// Decides which demonstration events to record, and only once each.
// An event carries the industry name at most. Answers are never passed on.
import { getScenario, type DemoAction, type DemoState } from "./engine.ts";

export type DemoEvent =
  | "guided_demo_viewed"
  | "guided_demo_industry_selected"
  | "guided_demo_started"
  | "guided_demo_completed"
  | "guided_demo_restarted";

export type SendDemoEvent = (event: DemoEvent, data?: { industry: string }) => void;

export function createDemoTracker(send: SendDemoEvent) {
  let viewed = false;
  let started = false;
  let completed = false;
  return {
    viewed() {
      if (viewed) return;
      viewed = true;
      send("guided_demo_viewed");
    },
    changed(action: DemoAction, before: DemoState, after: DemoState) {
      if (before === after) return;
      const data = { industry: after.scenarioId };
      if (action.type === "scenario" || action.type === "restart") {
        started = false;
        completed = false;
        send(action.type === "scenario" ? "guided_demo_industry_selected" : "guided_demo_restarted", data);
        return;
      }
      if (!started && action.type === "answer") {
        started = true;
        send("guided_demo_started", data);
      }
      if (!completed && after.position > getScenario(after.scenarioId).steps.length) {
        completed = true;
        send("guided_demo_completed", data);
      }
    },
  };
}
