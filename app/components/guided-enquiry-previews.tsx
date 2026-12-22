import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { TrayIcon } from "@phosphor-icons/react/dist/ssr/Tray";
import { TokaniIcon } from "./tokani-icon";
import { getScenario, outcomeOf, type DemoState } from "../lib/guided-enquiry-demo/engine";
import styles from "./guided-enquiry-demo.module.css";

const reference = "DEMO-1042";

/** Both previews are built from the visitor's own selections. */
export default function Previews({ state }: { state: DemoState }) {
  const scenario = getScenario(state.scenarioId);
  const { requested, given, stillToAsk, nextAction } = outcomeOf(state);
  const rows = (
    <dl className={styles.rows}>
      {given.map((row) => <div key={row.id}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
    </dl>
  );
  return (
    <>
      <p role="status" className={styles.done}>Demonstration complete. No enquiry or email was sent.</p>
      <div className={styles.previews}>
        <section aria-labelledby="preview-customer" data-testid="customer-preview">
          <h4 id="preview-customer"><TokaniIcon icon={EnvelopeSimpleIcon} tone="blue" />What your customer receives</h4>
          <div className={styles.message}>
            <p className={styles.brand}>{scenario.business}</p>
            <p className={styles.subject}>Thank you for your request</p>
            <p>Bula Sample Customer,</p>
            <p>We have received your request: <strong>{requested}</strong>.</p>
            {rows}
            <p><strong>What happens next.</strong> {scenario.customerNext}</p>
            <p className={styles.fine}>This is an enquiry, not a confirmed booking or quote. Reference {reference} (fictional).</p>
          </div>
        </section>
        <section aria-labelledby="preview-business" data-testid="business-preview">
          <h4 id="preview-business"><TokaniIcon icon={TrayIcon} tone="brown" />What your team receives</h4>
          <div className={styles.message}>
            <p className={styles.brand}>To: {scenario.team}</p>
            <p className={styles.subject}>New enquiry: {requested}</p>
            <p>From Sample Customer (fictional). Reference {reference}.</p>
            {rows}
            {stillToAsk.length > 0 && <p><strong>Still to ask:</strong> {stillToAsk.join(", ")}</p>}
            <p className={styles.nextAction}><strong>Suggested next step.</strong> {nextAction}</p>
          </div>
        </section>
      </div>
      <section className={styles.crm} aria-labelledby="preview-crm" data-testid="crm-preview">
        <div>
          <h4 id="preview-crm">The same enquiry as a CRM lead</h4>
          <p>Optional integration, scoped separately. Concept only.</p>
        </div>
        <dl>
          <div><dt>Lead</dt><dd>{requested}</dd></div>
          <div><dt>Status</dt><dd>New</dd></div>
          <div><dt>Assigned to</dt><dd>{scenario.team}</dd></div>
          <div><dt>Follow-up</dt><dd>Reply to customer</dd></div>
        </dl>
      </section>
    </>
  );
}
