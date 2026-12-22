"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { Icon } from "@phosphor-icons/react";
import { AirplaneTiltIcon } from "@phosphor-icons/react/dist/ssr/AirplaneTilt";
import { BuildingsIcon } from "@phosphor-icons/react/dist/ssr/Buildings";
import { BusIcon } from "@phosphor-icons/react/dist/ssr/Bus";
import { CompassIcon } from "@phosphor-icons/react/dist/ssr/Compass";
import { HammerIcon } from "@phosphor-icons/react/dist/ssr/Hammer";
import { TokaniIcon } from "./tokani-icon";
import { recordDemo } from "./measurement";
import GuidedCta from "./guided-cta";
import Previews from "./guided-enquiry-previews";
import { scenarios, type Question } from "../lib/guided-enquiry-demo/scenarios";
import { demoReducer, getScenario, initialDemo, missingQuestions, optionsFor, summarise, visibleQuestions, type DemoAction, type DemoState } from "../lib/guided-enquiry-demo/engine";
import { createDemoTracker } from "../lib/guided-enquiry-demo/tracking";
import styles from "./guided-enquiry-demo.module.css";

const icons: Record<string, Icon> = {
  tours: CompassIcon,
  travel: AirplaneTiltIcon,
  transport: BusIcon,
  trades: HammerIcon,
  hotels: BuildingsIcon,
};

function visibleIds(state: DemoState) {
  return getScenario(state.scenarioId).steps.flatMap((step) => visibleQuestions(step, state.answers));
}

export default function GuidedEnquiryDemo() {
  const [state, setState] = useState(initialDemo);
  const [announcement, setAnnouncement] = useState("");
  const [tracker] = useState(() => createDemoTracker(recordDemo));
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef<"heading" | "error" | null>(null);

  const scenario = getScenario(state.scenarioId);
  const review = scenario.steps.length;
  const step = scenario.steps[state.position];
  const missing = step && state.showErrors ? missingQuestions(step, state.answers).map(({ id }) => id) : [];

  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        tracker.viewed();
        observer.disconnect();
      },
      { rootMargin: "-25% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [tracker]);

  useEffect(() => {
    const target = moveFocus.current;
    moveFocus.current = null;
    if (target === "heading") heading.current?.focus();
    if (target === "error") root.current?.querySelector<HTMLElement>('[aria-invalid="true"] input')?.focus();
  }, [state]);

  function apply(action: DemoAction) {
    const after = demoReducer(state, action);
    if (after === state && action.type !== "next") return;
    tracker.changed(action, state, after);
    if (action.type === "answer") {
      const before = visibleIds(state).map(({ id }) => id);
      const added = visibleIds(after).filter(({ id }) => !before.includes(id));
      setAnnouncement(added.length ? `Added for your answer: ${added.map(({ ask }) => ask).join(" ")}` : "");
    } else {
      setAnnouncement("");
      if (action.type !== "scenario") moveFocus.current = after.showErrors ? "error" : "heading";
    }
    setState(after);
  }

  const title = step ? step.title : state.position === review ? "Check your request" : "See both sides of the enquiry";

  return (
    <div className={styles.demo} ref={root} data-testid="guided-demo">
      <div className={styles.industries} role="group" aria-label="Choose an industry">
        {scenarios.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={id === scenario.id} onClick={() => apply({ type: "scenario", id })}>
            <TokaniIcon icon={icons[id]} size={22} />
            {name}
          </button>
        ))}
      </div>
      <div className={styles.app}>
        <div className={styles.appBar}>
          <strong>{scenario.business}</strong>
          <span>Fictional business</span>
        </div>
        <div className={styles.panel}>
          {state.position <= review && (
            <>
              <ol className={styles.progress} aria-label="Progress">
                {[...scenario.steps.map((item) => item.title), "Review"].map((name, index) => (
                  <li key={name} aria-current={index === state.position ? "step" : undefined} data-done={index <= state.position}>
                    <span>{name}</span>
                  </li>
                ))}
              </ol>
              <p className={styles.stepCount}>Step {state.position + 1} of {review + 1}</p>
            </>
          )}
          <h3 ref={heading} tabIndex={-1}>{title}</h3>

          {step && (
            <div className={styles.questions}>
              {visibleQuestions(step, state.answers).map((question) => (
                <QuestionField
                  key={`${scenario.id}-${question.id}`}
                  question={question}
                  options={optionsFor(question, state.answers)}
                  value={state.answers[question.id]}
                  invalid={missing.includes(question.id)}
                  onAnswer={(value) => apply({ type: "answer", question: question.id, value })}
                />
              ))}
            </div>
          )}

          {state.position === review && (
            <>
              <dl className={styles.review}>
                {scenario.steps.map((item, index) => (
                  <div key={item.title} className={styles.reviewStep}>
                    <dt>
                      {item.title}
                      <button type="button" onClick={() => apply({ type: "edit", position: index })}>
                        Change<span className="sr-only"> {item.title.toLowerCase()}</span>
                      </button>
                    </dt>
                    {summarise(state).filter((row) => row.step === index).map((row) => (
                      <dd key={row.id}><span>{row.label}</span> <strong>{row.value ?? "Not answered"}</strong></dd>
                    ))}
                  </div>
                ))}
              </dl>
              <p className={styles.hint}>A real enquiry would ask for contact details here. This demonstration does not.</p>
            </>
          )}

          {state.position > review && <Previews state={state} />}

          <p className="sr-only" aria-live="polite">{announcement}</p>

          <div className={styles.actions}>
            {state.position > review ? (
              <>
                <GuidedCta placement="demo" className="button">Build something like this for my business</GuidedCta>
                <button type="button" className={styles.quiet} onClick={() => apply({ type: "back" })}>Change answers</button>
                <button type="button" className={styles.quiet} onClick={() => apply({ type: "restart" })}>Start again</button>
              </>
            ) : (
              <>
                <button type="button" className="button" onClick={() => apply({ type: "next" })}>
                  {state.position === review ? "Show what happens next" : "Continue"}
                </button>
                {state.position > 0 && <button type="button" className={styles.quiet} onClick={() => apply({ type: "back" })}>Back</button>}
                {state.position > 0 && <button type="button" className={styles.quiet} onClick={() => apply({ type: "restart" })}>Start again</button>}
              </>
            )}
          </div>
        </div>
      </div>
      <p className={styles.privacy}>
        <strong>Interactive demonstration.</strong> No personal information is required. No enquiry or email will be sent, and your answers are not saved.
      </p>
    </div>
  );
}

function QuestionField({
  question,
  options,
  value,
  invalid,
  onAnswer,
}: {
  question: Question;
  options: readonly string[];
  value: string | undefined;
  invalid: boolean;
  onAnswer: (value: string) => void;
}) {
  const id = useId();
  if (question.kind === "count") {
    const count = Number(value);
    return (
      <div className={styles.count} role="group" aria-labelledby={id}>
        <p id={id} className={styles.ask}>{question.ask}</p>
        <div>
          <button type="button" aria-label={`Fewer ${question.label.toLowerCase()}`} aria-disabled={count <= question.min} onClick={() => onAnswer(String(count - 1))}>−</button>
          <output aria-live="polite">{count}</output>
          <button type="button" aria-label={`More ${question.label.toLowerCase()}`} aria-disabled={count >= question.max} onClick={() => onAnswer(String(count + 1))}>+</button>
        </div>
      </div>
    );
  }
  return (
    <div
      role="radiogroup"
      aria-labelledby={id}
      aria-required={!question.optional}
      aria-invalid={invalid}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={question.when ? styles.conditional : undefined}
    >
      <p id={id} className={styles.ask}>{question.ask}{question.optional && <span> (optional)</span>}</p>
      {invalid && <p id={`${id}-error`} className={styles.error}>Choose an option to continue.</p>}
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option}>
            <input type="radio" name={id} value={option} checked={option === value} onChange={() => onAnswer(option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
