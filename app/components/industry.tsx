import Link from "next/link";
import { deliveryLabels, type Audience, type JourneyStep, type Pathway } from "../lib/industries";
import { getMaiProduct } from "../lib/product-catalogue";
import AvailabilityLabel from "./availability-label";
import styles from "./industry.module.css";

// Reusable parts for industry pages. Content comes from app/lib/industries.ts.

/** Who the page is for: their everyday problem and a sensible first step. */
export function AudienceTable({ audiences }: { audiences: readonly Audience[] }) {
  return (
    <ul className={styles.audiences} role="list">
      {audiences.map((audience) => (
        <li key={audience.name}>
          <h3>{audience.name}</h3>
          <p>{audience.problem}</p>
          <p><strong>A useful first step</strong>{audience.start}</p>
        </li>
      ))}
    </ul>
  );
}

/** The customer journey, with a plain label for how each step would be delivered. */
export function CustomerJourney({ steps }: { steps: readonly JourneyStep[] }) {
  return (
    <ol className={styles.journey} role="list">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className={styles.number} aria-hidden="true">{index + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </div>
          <p className={styles.delivery} data-delivery={step.delivery}>
            {step.product && <span className={styles.product}><strong>{getMaiProduct(step.product).name}</strong> <AvailabilityLabel product={step.product} /></span>}
            {deliveryLabels[step.delivery]}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** A shorter pathway for industries that do not need a page of their own. */
export function IndustryPathway({ pathway }: { pathway: Pathway }) {
  return (
    <article className={styles.pathway} id={pathway.id} aria-labelledby={`${pathway.id}-heading`}>
      <div>
        <h2 id={`${pathway.id}-heading`}>{pathway.name}</h2>
        <p className={styles.muted}>{pathway.audience}</p>
      </div>
      <div>
        <h3>What usually gets in the way</h3>
        <ul>{pathway.problems.map((problem) => <li key={problem}>{problem}</li>)}</ul>
        <h3>How we can help</h3>
        <p>{pathway.help}</p>
        <div className={styles.links}>
          {pathway.links.map((link) => (
            <p key={link.href}>
              <Link className="text-link" href={link.href}>{link.label} →</Link>
              {link.product && <AvailabilityLabel product={link.product} />}
            </p>
          ))}
        </div>
        {pathway.proof && (
          <p className={styles.proof}>{pathway.proof.text} <Link href={pathway.proof.href}>{pathway.proof.label}</Link></p>
        )}
      </div>
    </article>
  );
}
