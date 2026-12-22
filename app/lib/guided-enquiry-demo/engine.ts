// State and conditional rules for the Guided Enquiries demonstration.
// Everything here is a pure function: no network, storage or browser access.
import { scenarios, type Question, type Rule, type Scenario, type Step } from "./scenarios.ts";

export type Answers = Readonly<Record<string, string>>;
export type DemoState = {
  scenarioId: string;
  /** 0 to n-1 are question steps, n is the review and n+1 is the result. */
  position: number;
  answers: Answers;
  /** True while changing an answer from the review. */
  editing: boolean;
  /** True after Continue was pressed with a required answer missing. */
  showErrors: boolean;
};
export type DemoAction =
  | { type: "scenario"; id: string }
  | { type: "answer"; question: string; value: string }
  | { type: "edit"; position: number }
  | { type: "next" | "back" | "restart" };

const has = (record: object, key: string) => Object.prototype.hasOwnProperty.call(record, key);

export function getScenario(id: string): Scenario {
  return scenarios.find((scenario) => scenario.id === id) ?? scenarios[0];
}

function ruleHolds(rule: Rule, answers: Answers): boolean {
  const value = answers[rule.question];
  return "is" in rule ? rule.is.includes(value) : Number(value) >= rule.atLeast;
}

function matches(when: readonly Rule[] | undefined, answers: Answers): boolean {
  return !when || when.some((rule) => ruleHolds(rule, answers));
}

/** Options on offer now, leaving out one already used by another question. */
export function optionsFor(question: Question, answers: Answers): readonly string[] {
  if (question.kind !== "choice") return [];
  const taken = question.notSameAs ? answers[question.notSameAs] : undefined;
  return question.options.filter((option) => option !== taken);
}

function isValid(question: Question, value: string, answers: Answers): boolean {
  if (question.kind === "choice") return optionsFor(question, answers).includes(value);
  return /^\d{1,3}$/.test(value) && Number(value) >= question.min && Number(value) <= question.max;
}

/**
 * Keeps only answers that belong to a question being asked and are still valid.
 * Questions depend only on earlier ones, so one pass in order is enough and an
 * answer to a hidden question can never reach the review or the previews.
 */
export function reconcile(scenario: Scenario, answers: Answers): Answers {
  const kept: Record<string, string> = {};
  for (const step of scenario.steps) {
    for (const question of step.questions) {
      if (!matches(question.when, kept)) continue;
      const value = has(answers, question.id) ? answers[question.id] : undefined;
      if (value !== undefined && isValid(question, value, kept)) kept[question.id] = value;
      else if (question.kind === "count") kept[question.id] = String(question.start);
    }
  }
  return kept;
}

export function visibleQuestions(step: Step, answers: Answers): readonly Question[] {
  return step.questions.filter((question) => matches(question.when, answers));
}

export function missingQuestions(step: Step, answers: Answers): readonly Question[] {
  return visibleQuestions(step, answers).filter(
    (question) => !(question.kind === "choice" && question.optional) && !has(answers, question.id),
  );
}

export function startScenario(id: string): DemoState {
  const scenario = getScenario(id);
  return { scenarioId: scenario.id, position: 0, answers: reconcile(scenario, {}), editing: false, showErrors: false };
}

export const initialDemo = startScenario(scenarios[0].id);

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  const scenario = getScenario(state.scenarioId);
  const review = scenario.steps.length;
  switch (action.type) {
    case "scenario":
      if (action.id === state.scenarioId || !scenarios.some(({ id }) => id === action.id)) return state;
      return startScenario(action.id);
    case "answer": {
      const step = scenario.steps[state.position];
      const question = step && visibleQuestions(step, state.answers).find(({ id }) => id === action.question);
      if (!question || !isValid(question, action.value, state.answers)) return state;
      // Errors return on the next Continue, so a question that has just appeared is never already marked wrong.
      return { ...state, answers: reconcile(scenario, { ...state.answers, [question.id]: action.value }), showErrors: false };
    }
    case "next": {
      if (state.position > review) return state;
      if (state.position === review) {
        const incomplete = scenario.steps.findIndex((step) => missingQuestions(step, state.answers).length > 0);
        return incomplete < 0 ? { ...state, position: review + 1 } : { ...state, position: incomplete, showErrors: true };
      }
      if (missingQuestions(scenario.steps[state.position], state.answers).length > 0) return { ...state, showErrors: true };
      if (!state.editing) return { ...state, position: state.position + 1, showErrors: false };
      // An edit returns to the review, unless it opened a new question elsewhere.
      const incomplete = scenario.steps.findIndex((step) => missingQuestions(step, state.answers).length > 0);
      return incomplete < 0
        ? { ...state, position: review, editing: false, showErrors: false }
        : { ...state, position: incomplete, showErrors: false };
    }
    case "back":
      return state.position === 0 ? state : { ...state, position: state.position - 1, editing: false, showErrors: false };
    case "edit":
      return state.position === review && Number.isInteger(action.position) && action.position >= 0 && action.position < review
        ? { ...state, position: action.position, editing: true, showErrors: false }
        : state;
    case "restart":
      return startScenario(state.scenarioId);
  }
}

export type SummaryRow = { id: string; step: number; label: string; value: string | null };

/** Every question asked, in order. A skipped optional question has a null value. */
export function summarise(state: DemoState): readonly SummaryRow[] {
  return getScenario(state.scenarioId).steps.flatMap((step, index) =>
    visibleQuestions(step, state.answers).map((question) => {
      const value = has(state.answers, question.id) ? state.answers[question.id] : null;
      return { id: question.id, step: index, label: question.label, value: question.kind === "count" && value === "0" ? "None" : value };
    }),
  );
}

export type DemoOutcome = {
  requested: string;
  given: readonly SummaryRow[];
  stillToAsk: readonly string[];
  nextAction: string;
};

/** What the two previews show. Both are built from the visitor's own answers. */
export function outcomeOf(state: DemoState): DemoOutcome {
  const rows = summarise(state);
  const scenario = getScenario(state.scenarioId);
  return {
    requested: rows[0].value ?? scenario.name,
    given: rows.filter((row) => row.value !== null),
    stillToAsk: rows.filter((row) => row.value === null).map((row) => row.label),
    nextAction: scenario.nextActions.find((action) => matches(action.when, state.answers))?.text ?? "",
  };
}
