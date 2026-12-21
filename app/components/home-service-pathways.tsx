import Link from "next/link";
import { TokaniIcon, serviceIcons, serviceTones } from "./tokani-icon";
import { services } from "../lib/content";
import styles from "../home.module.css";

// Stage, price and price note come from the service catalogue. Only the short
// homepage wording lives here, so prices cannot drift between pages.
const pathways = {
  "website-development": {
    audience: "For small businesses getting started online",
    summary: "Professional website, business email and first-year hosting.",
  },
  "crm-workflows": {
    audience: "For growing teams that need better follow-up",
    summary: "Website, CRM, customer follow-up and practical automation.",
  },
  "custom-systems": {
    audience: "For organisations with their own way of working",
    summary: "Custom systems, integrations and operational workflows.",
  },
} as const;

export default function ServicePathways() {
  return (
    <section className={`wrap ${styles.section}`} id="services" aria-labelledby="services-heading">
      <div className={styles.sectionIntro}>
        <h2 id="services-heading">Start where your business is today.</h2>
        <p>Websites, CRM and custom business systems for Fiji, in three clear stages.</p>
      </div>
      <div className={styles.pathways}>
        {services.map((service) => (
          <article key={service.slug} className={styles.pathway} data-tone={serviceTones[service.slug]}>
            <div className={styles.pathwayTitle}>
              <TokaniIcon icon={serviceIcons[service.slug]} variant="tile" tone={serviceTones[service.slug]} />
              <div>
                <h3>{service.stage}</h3>
                <p>{service.meaning}</p>
              </div>
            </div>
            <p className={styles.price}>
              <strong>{service.price}</strong>
              <span>{service.priceNote}</span>
            </p>
            <p className={styles.pathwaySummary}>{pathways[service.slug].summary}</p>
            <p className={styles.audience}>{pathways[service.slug].audience}</p>
            <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.stage} →</Link>
          </article>
        ))}
      </div>
      <p className={styles.note}>
        Included hosting and software licences cover the first 12 months. Your written quotation confirms scope, domain and renewal costs.{" "}
        <Link href="/services">Compare what is included</Link>
      </p>
    </section>
  );
}
