import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { scenarios, type Question, type Rule, type Scenario } from "../app/lib/guided-enquiry-demo/scenarios.ts";
import {
  demoReducer,
  getScenario,
  initialDemo,
  missingQuestions,
  optionsFor,
  outcomeOf,
  reconcile,
  startScenario,
  summarise,
  visibleQuestions,
  type DemoAction,
  type DemoState,
} from "../app/lib/guided-enquiry-demo/engine.ts";
import { createDemoTracker } from "../app/lib/guided-enquiry-demo/tracking.ts";

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

const run = (state: DemoState, ...actions: DemoAction[]) => actions.reduce(demoReducer, state);
const answer = (question: string, value: string): DemoAction => ({ type: "answer", question, value });
const next: DemoAction = { type: "next" };
const back: DemoAction = { type: "back" };
const restart: DemoAction = { type: "restart" };
const edit = (position: number): DemoAction => ({ type: "edit", position });
const asked = (state: DemoState) => summarise(state).map(({ id }) => id);
const valueOf = (state: DemoState, id: string) => summarise(state).find((row) => row.id === id)?.value;

/** Answers each step in turn, then continues. */
function complete(id: string, steps: [string, string][][]) {
  return steps.reduce((state, step) => run(state, ...step.map(([q, v]) => answer(q, v)), next), startScenario(id));
}

const tour = [
  [["experience", "Island day trip"], ["style", "Shared with other guests"]],
  [["adults", "2"], ["children", "2"], ["childAges", "5 to 11"]],
  [["timing", "Next month"], ["transfers", "Yes, please"], ["pickup", "Hotel or resort"]],
] as [string, string][][];

test("the five required industries exist with three to five short question groups", () => {
  assert.deepEqual(scenarios.map(({ id }) => id), ["tours", "travel", "transport", "trades", "hotels"]);
  for (const scenario of scenarios) {
    const groups = scenario.steps.length + 1; // the review is the last group
    assert.ok(groups >= 3 && groups <= 5, scenario.id);
    for (const step of scenario.steps) assert.ok(step.questions.length >= 1 && step.questions.length <= 4, step.title);
    assert.match(scenario.business, /^Sample /, "Every business must be recognisably fictional");
  }
});

test("every rule points to an earlier question and to an option that exists", () => {
  for (const scenario of scenarios) {
    const earlier = new Map<string, Question>();
    const check = (rule: Rule) => {
      const source = earlier.get(rule.question);
      assert.ok(source, `${scenario.id}: ${rule.question} must come earlier`);
      if ("is" in rule) {
        assert.equal(source.kind, "choice");
        for (const value of rule.is) assert.ok(source.kind === "choice" && source.options.includes(value), `${scenario.id}: ${value}`);
      } else assert.equal(source.kind, "count");
    };
    for (const question of scenario.steps.flatMap((step) => step.questions)) {
      assert.ok(!earlier.has(question.id), `${scenario.id}: ${question.id} is used twice`);
      question.when?.forEach(check);
      if (question.kind === "choice") {
        assert.ok(question.options.length >= 2);
        assert.equal(new Set(question.options).size, question.options.length);
        if (question.notSameAs) assert.ok(earlier.has(question.notSameAs));
      } else assert.ok(question.min <= question.start && question.start <= question.max);
      earlier.set(question.id, question);
    }
    scenario.nextActions.forEach((action) => action.when?.forEach(check));
    assert.equal(scenario.nextActions.at(-1)?.when, undefined, "The last next action must always apply");
  }
});

test("no scenario asks for personal, sensitive or identifying information", () => {
  const wording = scenarios.flatMap((s) => s.steps.flatMap((step) => step.questions.flatMap((q) => [q.ask, q.label]))).join("\n");
  assert.doesNotMatch(wording, /\b(name|email|phone|mobile|address|passport|birth|medical|health|card|payment|whatsapp)\b/i);
  // Every answer is chosen from a list or counted: there is no free text question.
  for (const question of scenarios.flatMap((s) => s.steps.flatMap((step) => step.questions))) assert.ok(["choice", "count"].includes(question.kind));
});

test("the demonstration opens on tours with nothing chosen for the visitor", () => {
  assert.equal(initialDemo.scenarioId, "tours");
  assert.equal(initialDemo.position, 0);
  assert.equal(initialDemo.showErrors, false);
  for (const scenario of scenarios) {
    const chosen = Object.keys(startScenario(scenario.id).answers);
    const counts = scenario.steps.flatMap((step) => step.questions).filter((q) => q.kind === "count").map((q) => q.id);
    assert.ok(chosen.every((id) => counts.includes(id)), scenario.id);
  }
});

test("a required question stops progress and an optional one does not", () => {
  const stopped = run(initialDemo, next);
  assert.equal(stopped.position, 0);
  assert.equal(stopped.showErrors, true);
  const chosen = run(stopped, answer("experience", "Island day trip"));
  assert.equal(chosen.showErrors, false, "A newly added question must not open already marked wrong");
  assert.equal(run(chosen, next).position, 0, "The added question is required too");
  assert.equal(run(chosen, answer("style", "Private for our group"), next).position, 1);

  const review = complete("tours", tour);
  assert.equal(review.position, 3, "Staying in was skipped because it is optional");
  assert.equal(valueOf(review, "stay"), null);
  assert.deepEqual(outcomeOf(review).stillToAsk, ["Staying in"]);
});

test("tours: child ages, sharing and pickup appear only when relevant", () => {
  assert.ok(!asked(run(initialDemo, answer("experience", "Private tour"))).includes("style"));
  for (const value of ["Island day trip", "Cultural experience", "Adventure activity"]) assert.ok(asked(run(initialDemo, answer("experience", value))).includes("style"), value);
  const group = complete("tours", tour.slice(0, 1));
  assert.ok(!asked(group).includes("childAges"));
  assert.ok(asked(run(group, answer("children", "1"))).includes("childAges"));
  assert.ok(!asked(run(group, answer("children", "1"), answer("childAges", "Under 5"), answer("children", "0"))).includes("childAges"));
  const dates = complete("tours", tour.slice(0, 2));
  assert.ok(!asked(run(dates, answer("transfers", "No, thank you"))).includes("pickup"));
  assert.ok(asked(run(dates, answer("transfers", "Yes, please"))).includes("pickup"));
});

test("travel: group, multi-destination and accommodation questions appear only when relevant", () => {
  const trip = (value: string) => asked(run(startScenario("travel"), answer("trip", value)));
  assert.ok(["groupSize", "groupNeeds"].every((id) => trip("Group travel").includes(id)));
  assert.ok(!trip("Group travel").includes("travellers"));
  assert.ok(trip("Holiday").includes("travellers"));
  assert.ok(!trip("Holiday").includes("groupSize") && !trip("Holiday").includes("stops"));
  assert.ok(trip("Multi-destination trip").includes("stops"));
  const last = complete("travel", [[["trip", "Holiday"]], [["from", "Nadi"], ["region", "Asia"], ["timing", "Next month"]]]);
  assert.equal(last.position, 2);
  assert.ok(!asked(run(last, answer("include", "Flights only"))).includes("hotel"));
  assert.ok(asked(run(last, answer("include", "Complete travel package"))).includes("hotel"));
});

test("transport: direction, frequency and return timing appear only when relevant", () => {
  const service = (value: string) => asked(run(startScenario("transport"), answer("service", value)));
  assert.ok(service("Airport transfer").includes("direction") && !service("Airport transfer").includes("frequency"));
  assert.ok(service("Staff transport").includes("frequency") && !service("Staff transport").includes("direction"));
  assert.ok(service("Scheduled transport").includes("frequency"));
  assert.ok(!service("Private group transfer").includes("frequency") && !service("Private group transfer").includes("direction"));
  const journey = complete("transport", [[["service", "Private group transfer"]]]);
  assert.ok(!asked(run(journey, answer("way", "One way"))).includes("back"));
  assert.ok(asked(run(journey, answer("way", "Return"))).includes("back"));
});

test("transport: the pickup cannot also be the destination", () => {
  const journey = run(complete("transport", [[["service", "Private group transfer"]]]), answer("from", "Suva"), answer("to", "Denarau"));
  const to = getScenario("transport").steps[1].questions[1];
  assert.ok(!optionsFor(to, journey.answers).includes("Suva"));
  assert.equal(run(journey, answer("to", "Suva")), journey);
  const moved = run(journey, answer("from", "Denarau"));
  assert.equal(valueOf(moved, "to"), null, "A destination that became the pickup is removed");
});

test("trades: problem and site access appear only when relevant", () => {
  const work = (value: string) => asked(run(startScenario("trades"), answer("work", value)));
  assert.ok(work("Repair").includes("problem"));
  for (const value of ["New installation", "Maintenance", "Site inspection"]) assert.ok(!work(value).includes("problem"), value);
  const site = complete("trades", [[["work", "Maintenance"], ["trade", "Electrical"]]]);
  assert.ok(!asked(run(site, answer("property", "Residential"))).includes("access"));
  assert.ok(asked(run(site, answer("property", "Commercial"))).includes("access"));
});

test("hotels: venue, meals and rooms appear only when relevant", () => {
  const occasion = (value: string) => asked(run(startScenario("hotels"), answer("event", value)));
  assert.ok(occasion("Wedding").includes("venue") && !occasion("Wedding").includes("rooms"));
  assert.ok(!occasion("Group accommodation").includes("venue") && occasion("Group accommodation").includes("rooms"));
  assert.ok(!occasion("Group accommodation").includes("stay"));
  const venue = complete("hotels", [[["event", "Wedding"], ["guests", "Up to 30"], ["timing", "In 3 to 6 months"]]]);
  assert.ok(asked(run(venue, answer("catering", "Catering needed"))).includes("meals"));
  assert.ok(!asked(run(venue, answer("catering", "No catering"))).includes("meals"));
  const stay = run(venue, answer("venue", "Indoor"), answer("catering", "No catering"), next);
  assert.ok(asked(run(stay, answer("stay", "Rooms needed"))).includes("rooms"));
  assert.ok(!asked(run(stay, answer("stay", "No rooms needed"))).includes("rooms"));
});

test("Back keeps answers and stops at the first group", () => {
  const second = complete("tours", tour.slice(0, 1));
  const first = run(second, back);
  assert.equal(first.position, 0);
  assert.equal(valueOf(first, "style"), "Shared with other guests");
  assert.equal(run(first, back), first);
  assert.equal(run(complete("tours", tour.slice(0, 2)), back).position, 1, "Back moves one group at a time");
});

test("editing from the review returns to the review with the new answer", () => {
  const editing = run(complete("tours", tour), edit(2));
  assert.equal(editing.position, 2);
  const review = run(editing, answer("timing", "This month"), next);
  assert.equal(review.position, 3);
  assert.equal(review.editing, false);
  assert.equal(valueOf(review, "timing"), "This month");
  assert.equal(valueOf(review, "experience"), "Island day trip");
});

test("changing a parent answer removes obsolete answers everywhere, for good", () => {
  const review = complete("tours", tour);
  const changed = run(review, edit(2), answer("transfers", "No, thank you"), next);
  assert.ok(!("pickup" in changed.answers));
  assert.doesNotMatch(JSON.stringify(outcomeOf(run(changed, next))), /Hotel or resort|Pickup|vehicle availability/);
  const again = run(changed, edit(2), answer("transfers", "Yes, please"));
  assert.equal(valueOf(again, "pickup"), null, "An old answer must not come back");
  assert.equal(run(again, next).showErrors, true);
});

test("a chain of dependent answers is removed in one change", () => {
  const review = complete("hotels", [
    [["event", "Wedding"], ["guests", "Up to 30"], ["timing", "In 3 to 6 months"]],
    [["venue", "Outdoor"], ["catering", "No catering"]],
    [["stay", "Rooms needed"], ["rooms", "1 to 10"]],
  ]);
  assert.equal(review.position, 3);
  const changed = run(review, edit(0), answer("event", "Group accommodation"));
  assert.ok(!("venue" in changed.answers) && !("stay" in changed.answers));
  assert.equal(changed.answers.rooms, "1 to 10", "Rooms still applies to group accommodation");
  const reconciled = reconcile(getScenario("hotels"), { event: "Conference", stay: "No rooms needed", rooms: "1 to 10" });
  assert.deepEqual(reconciled, { event: "Conference", stay: "No rooms needed" });
  // Hiding a question must also hide what depended on it.
  const yesNo = { kind: "choice", label: "", ask: "", options: ["Yes", "No"] } as const;
  const chain: Scenario = {
    ...getScenario("tours"),
    steps: [{ title: "", questions: [{ ...yesNo, id: "a" }, { ...yesNo, id: "b", when: [{ question: "a", is: ["Yes"] }] }, { ...yesNo, id: "c", when: [{ question: "b", is: ["Yes"] }] }] }],
  };
  assert.deepEqual(reconcile(chain, { a: "No", b: "Yes", c: "Yes" }), { a: "No" });
});

test("an edit that opens a question in another group visits it before the review", () => {
  const review = complete("travel", [
    [["trip", "Holiday"]],
    [["from", "Nadi"], ["region", "Asia"], ["timing", "Next month"]],
    [["include", "Flights only"]],
  ]);
  const opened = run(review, edit(0), answer("trip", "Multi-destination trip"), next);
  assert.equal(opened.position, 1);
  assert.deepEqual(missingQuestions(getScenario("travel").steps[1], opened.answers).map(({ id }) => id), ["stops"]);
  assert.equal(run(opened, answer("stops", "Two"), next).position, 3);
});

test("switching industry starts clean and carries nothing across", () => {
  // "timing", "from" and "stay" are used by more than one industry.
  const changed = run(complete("tours", tour), { type: "scenario", id: "travel" });
  assert.deepEqual(changed, startScenario("travel"));
  assert.deepEqual(run(changed, { type: "scenario", id: "tours" }), startScenario("tours"));
  assert.equal(run(changed, { type: "scenario", id: "travel" }), changed);
});

test("restart clears answers, errors and position but keeps the industry", () => {
  const finished = run(complete("tours", tour), next);
  assert.equal(finished.position, 4);
  assert.deepEqual(run(finished, restart), startScenario("tours"));
  assert.deepEqual(run(startScenario("trades"), next, restart), startScenario("trades"));
});

test("invalid actions and states are refused", () => {
  const same = (state: DemoState, action: DemoAction) => assert.equal(run(state, action), state, JSON.stringify(action));
  for (const id of ["unknown", "", "__proto__", "constructor"]) same(initialDemo, { type: "scenario", id });
  for (const [question, value] of [["experience", "Free text"], ["experience", "<img src=x onerror=alert(1)>"], ["style", "Private for our group"], ["adults", "3"], ["unknown", "x"], ["__proto__", "x"], ["constructor", "x"]]) same(initialDemo, answer(question, value));
  const group = complete("tours", tour.slice(0, 1));
  for (const value of ["0", "31", "-1", "1.5", "two", "", " 2", "1e1", "0x2", "NaN"]) same(group, answer("adults", value));
  assert.equal(run(group, answer("adults", "1")).answers.adults, "1");
  assert.equal(run(group, answer("adults", "30")).answers.adults, "30");
  same(initialDemo, edit(1));
  const review = complete("tours", tour);
  for (const position of [-1, 3, 4, 0.5, NaN]) same(review, edit(position));
  same(review, answer("timing", "This month"));
  const finished = run(review, next);
  same(finished, next);
  assert.equal(getScenario("unknown").id, "tours");
  // A review that somehow lost an answer sends the visitor to it instead of finishing.
  const damaged = run({ ...review, answers: reconcile(getScenario("tours"), { ...review.answers, timing: "Never" }) }, next);
  assert.equal(damaged.position, 2);
  assert.equal(damaged.showErrors, true);
});

test("the previews use the visitor's own answers and a suitable next step", () => {
  const outcome = outcomeOf(run(complete("tours", tour), next));
  assert.equal(outcome.requested, "Island day trip");
  assert.deepEqual(outcome.given.map(({ label, value }) => [label, value]), [
    ["Experience", "Island day trip"],
    ["Private or shared", "Shared with other guests"],
    ["Adults", "2"],
    ["Children", "2"],
    ["Children’s ages", "5 to 11"],
    ["Preferred timing", "Next month"],
    ["Transfers", "Yes, please"],
    ["Pickup from", "Hotel or resort"],
  ]);
  assert.match(outcome.nextAction, /tour and vehicle availability/);
  const none = complete("tours", [tour[0], [["children", "0"]], tour[2]]);
  assert.equal(valueOf(none, "children"), "None");

  const nextAction = (id: string, answers: Record<string, string>) => outcomeOf({ ...startScenario(id), answers: reconcile(getScenario(id), answers) }).nextAction;
  assert.match(nextAction("tours", { transfers: "No, thank you" }), /this group size/);
  assert.match(nextAction("travel", { trip: "Group travel", include: "Complete travel package" }), /group availability/);
  assert.match(nextAction("travel", { trip: "Holiday", include: "Complete travel package" }), /accommodation options/);
  assert.match(nextAction("travel", { trip: "Holiday", include: "Flights only" }), /Compare suitable fares/);
  assert.match(nextAction("transport", { service: "Staff transport" }), /regular service quote/);
  assert.match(nextAction("transport", { service: "Airport transfer" }), /flight number/);
  assert.match(nextAction("transport", { service: "Private group transfer" }), /driver availability/);
  assert.match(nextAction("trades", { work: "Repair" }), /site visit/);
  assert.match(nextAction("trades", { work: "Maintenance", scope: "Less than a day" }), /photos/);
  assert.match(nextAction("hotels", { event: "Group accommodation" }), /room availability/);
  assert.match(nextAction("hotels", { event: "Wedding", stay: "No rooms needed" }), /venue calendar/);
});

/** Walks every combination of choices, trying counts at their limits. */
function everyPath(scenario: Scenario, visit: (state: DemoState) => void) {
  const walk = (state: DemoState, step: number, done: ReadonlySet<string>) => {
    const question = visibleQuestions(scenario.steps[step], state.answers).find(({ id }) => !done.has(id));
    if (!question) {
      const moved = run(state, next);
      assert.equal(moved.position, step + 1, "A fully answered group must continue");
      if (step + 1 === scenario.steps.length) visit(moved);
      else walk(moved, step + 1, done);
      return;
    }
    const after = new Set(done).add(question.id);
    if (question.kind === "count") {
      for (const value of new Set([question.min, question.max])) walk(run(state, answer(question.id, String(value))), step, after);
      return;
    }
    if (question.optional) walk(state, step, after);
    for (const option of optionsFor(question, state.answers)) walk(run(state, answer(question.id, option)), step, after);
  };
  walk(startScenario(scenario.id), 0, new Set());
}

for (const scenario of scenarios) {
  test(`${scenario.id}: every possible path completes with an accurate review and previews`, () => {
    let paths = 0;
    everyPath(scenario, (review) => {
      paths++;
      const rows = summarise(review);
      const answered = rows.filter((row) => row.value !== null);
      assert.deepEqual(Object.keys(review.answers), answered.map(({ id }) => id), "No hidden answer may be kept");
      for (const row of answered) assert.equal(row.value, review.answers[row.id] === "0" ? "None" : review.answers[row.id]);
      const finished = run(review, next);
      assert.equal(finished.position, scenario.steps.length + 1);
      const outcome = outcomeOf(finished);
      assert.deepEqual(outcome.given, answered);
      assert.equal(outcome.given.length + outcome.stillToAsk.length, rows.length);
      assert.equal(outcome.requested, rows[0].value);
      assert.ok(outcome.nextAction);
    });
    assert.ok(paths > 100, `${paths} paths`);
  });
}

function tracked() {
  const events: [string, unknown][] = [];
  const tracker = createDemoTracker((event, data) => events.push([event, data]));
  let state = initialDemo;
  const act = (...actions: DemoAction[]) => {
    for (const action of actions) {
      const after = demoReducer(state, action);
      tracker.changed(action, state, after);
      state = after;
    }
  };
  return { events, tracker, act, names: () => events.map(([name]) => name.replace("guided_demo_", "")) };
}
const tourActions = tour.flatMap((step) => [...step.map(([q, v]) => answer(q, v)), next]);

test("analytics records each step of a demonstration once", () => {
  const { tracker, act, names } = tracked();
  tracker.viewed();
  tracker.viewed();
  act({ type: "scenario", id: "tours" });
  assert.deepEqual(names(), ["viewed"], "Choosing the current industry is not a selection");
  act(...tourActions);
  assert.deepEqual(names(), ["viewed", "started"], "Reaching the review is not completion");
  act(next, next);
  assert.deepEqual(names(), ["viewed", "started", "completed"]);
  act(back, next, back, edit(0), next, next);
  assert.deepEqual(names(), ["viewed", "started", "completed"], "Changing answers is not a second completion");
  act(restart, ...tourActions, next);
  assert.deepEqual(names(), ["viewed", "started", "completed", "restarted", "started", "completed"]);
  act({ type: "scenario", id: "trades" }, answer("work", "Repair"), answer("work", "Repair"));
  assert.deepEqual(names().slice(6), ["industry_selected", "started"]);
});

test("analytics ignores refused actions and Continue without an answer", () => {
  const { act, names } = tracked();
  act(next, back, answer("experience", "Free text"), { type: "scenario", id: "unknown" }, edit(1));
  assert.deepEqual(names(), []);
});

test("analytics never receives an answer", () => {
  const { events, act } = tracked();
  const known = scenarios.map(({ id }) => id);
  for (const id of known.slice(1)) {
    act({ type: "scenario", id });
    for (const step of getScenario(id).steps) for (const q of step.questions) if (q.kind === "choice") act(answer(q.id, q.options[0]));
  }
  act(restart);
  assert.ok(events.length > 0);
  for (const [, data] of events) {
    assert.deepEqual(Object.keys(data as object), ["industry"]);
    assert.ok(known.includes((data as { industry: string }).industry));
  }
});

test("the demonstration makes no request and has no way to send or save answers", () => {
  globalThis.fetch = () => assert.fail("The demonstration must not make a request");
  run(complete("tours", tour), next, back, restart);
  const library = "../app/lib/guided-enquiry-demo/";
  const files = [
    ...readdirSync(new URL(library, import.meta.url)).map((name) => library + name),
    "../app/components/guided-enquiry-demo.tsx",
    "../app/components/guided-enquiry-previews.tsx",
    "../app/components/guided-cta.tsx",
  ];
  assert.equal(files.length, 6);
  for (const file of files) {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie|dangerouslySetInnerHTML|innerHTML|<form|<textarea|\/api\/|searchParams|use server/, file);
  }
});
