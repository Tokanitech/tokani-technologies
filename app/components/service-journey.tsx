"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { TokaniIcon, serviceIcons, serviceTones } from "./tokani-icon";
import { services } from "../lib/content";
import styles from "./service-journey.module.css";

const journeys = [
  ["Your business", "Website", "Enquiry", "Email"],
  ["Your business", "Website", "CRM", "Follow-up", "Sale"],
  ["Your process", "Custom system", "Teams", "Automation", "Reporting"],
] as const;

export default function ServiceJourney() {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const current = services[active];
  const steps = journeys[active];
  return (
    <div className={styles.journey}>
      <div className={styles.selector} role="group" aria-label="Choose your business stage">
        {services.map((service, index) => (
          <button
            key={service.slug}
            type="button"
            aria-pressed={active === index}
            aria-controls={panelId}
            onClick={() => setActive(index)}
            className={active === index ? styles.selected : ""}
          >
            <TokaniIcon icon={serviceIcons[service.slug]} variant="tile" tone={serviceTones[service.slug]} />
            <span className={styles.stageNumber}>{service.number} / {service.meaning}</span>
            <strong>{service.stage}</strong>
            <span>{service.short}</span>
          </button>
        ))}
      </div>
      <div id={panelId}>
      <div className={styles.body} key={current.slug}>
        <div className={styles.heading}>
          <div>
            <p className={styles.kicker}>How your business moves forward</p>
            <h2>{current.short}</h2>
            <p>{current.description}</p>
          </div>
          <div className={styles.price}>
            <span>Starting investment</span>
            <strong>{current.price}</strong>
            <small>{current.priceNote}</small>
          </div>
        </div>
        <ul className={styles.outcomes} role="list" aria-label={`What ${current.stage} is designed to help with`}>
          {current.outcomes.map((outcome) => <li key={outcome}><TokaniIcon icon={CheckIcon} tone="blue" size={18} />{outcome}</li>)}
        </ul>
        <div className={styles.flow} aria-label={`${current.stage} business workflow: ${steps.join(" to ")}`}>
          <svg className={styles.connector} viewBox="0 0 1000 48" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 34 24 H 966" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 9" />
          </svg>
          {steps.map((step, index) => (
            <div className={styles.node} key={step} style={{ animationDelay: `${index * 110}ms` }}>
              <span className={styles.dot} aria-hidden="true">{index + 1}</span>
              <span className={styles.step}>{step}</span>
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <p>{current.cardSummary}</p>
          <Link className="text-link" href={`/services/${current.slug}`}>Explore {current.stage} →</Link>
        </div>
      </div>
      </div>
      <noscript><p><Link href="/services">Compare all services →</Link></p></noscript>
    </div>
  );
}
