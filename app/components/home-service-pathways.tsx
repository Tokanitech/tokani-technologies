import Link from "next/link";
import { TokaniIcon, serviceIcons, serviceTones } from "./tokani-icon";
import { services } from "../lib/content";
import styles from "../home.module.css";

// Stage, price and price note come from the service catalogue. Only the short
// homepage wording lives here, so prices cannot drift between pages.
const pathways = {
  "website-development": {
    summary: "Be found, look professional and receive proper enquiries.",
    includes: "Professional website, business email and first-year hosting.",
    audience: "For businesses getting started online",
  },
  "crm-workflows": {
    summary: "Keep customers, enquiries and follow-up in one place.",
    includes: "Website, CRM, customer follow-up and practical automation.",
    audience: "For growing teams that need better follow-up",
  },
  "custom-systems": {
    summary: "Connect your teams and see how the work is going.",
    includes: "Custom systems, integrations and operational workflows.",
    audience: "For organisations with their own way of working",
  },
} as const;

const journey = [
  { title: "Establish your digital presence", copy: "A website and business email customers can trust.", service: "website-development" },
  { title: "Connect with your customers", copy: "Enquiries that arrive with the details you need.", service: "website-development" },
  { title: "Organise your business", copy: "Customer records and follow-up in one place.", service: "crm-workflows" },
  { title: "Simplify everyday operations", copy: "Less retyping, chasing and checking.", service: "crm-workflows" },
  { title: "Grow with technology that fits your needs", copy: "Systems built around how you already work.", service: "custom-systems" },
] as const;

export default function ServicePathways() {
  return (
    <section className={`wrap ${styles.section}`} id="services" aria-labelledby="services-heading">
      <div className={styles.sectionIntro}>
        <h2 id="services-heading">Start where your business is today.</h2>
        <p>Many businesses take these steps in order. You can begin at any of them.</p>
      </div>
      <ol className={styles.journey} role="list">
        {journey.map((step, index) => (
          <li key={step.title} data-tone={serviceTones[step.service]}>
            <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
      <div className={styles.pathways}>
        {services.map((service) => {
          const steps = journey.flatMap((step, index) => (step.service === service.slug ? [index + 1] : []));
          return (
            <article key={service.slug} className={styles.pathway} data-tone={serviceTones[service.slug]}>
              <div className={styles.pathwayTitle}>
                <TokaniIcon icon={serviceIcons[service.slug]} variant="tile" tone={serviceTones[service.slug]} />
                <div>
                  <h3>{service.stage}</h3>
                  <p>{service.meaning} · {steps.length > 1 ? `steps ${steps.join(" and ")}` : `step ${steps[0]}`}</p>
                </div>
              </div>
              <p className={styles.price}>
                <strong>{service.price}</strong>
                <span>{service.priceNote}</span>
              </p>
              <p className={styles.pathwaySummary}>{pathways[service.slug].summary}</p>
              <p className={styles.includes}>{pathways[service.slug].includes}</p>
              <p className={styles.audience}>{pathways[service.slug].audience}</p>
              <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.stage} →</Link>
            </article>
          );
        })}
      </div>
      <p className={styles.note}>
        Included hosting and software licences cover the first 12 months. Your written quotation confirms scope, domain and renewal costs.{" "}
        <Link href="/services">Compare what is included</Link>
      </p>
    </section>
  );
}
