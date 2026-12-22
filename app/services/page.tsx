import { TokaniIcon, serviceIcons, serviceTones } from "../components/tokani-icon";
import Link from "next/link";
import ServiceJourney from "../components/service-journey";
import { Breadcrumbs, Cta, PageIntro } from "../components/ui";
import { services } from "../lib/content";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Websites, CRM & Custom Systems",
  "Compare Tokani’s Yavu, Tubu and Qaqa services for Fiji businesses: websites, CRM, workflows and custom applications.",
  "/services",
);
export default function Services() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      </div>
      <PageIntro
        eyebrow="Services"
        title="Start where you are."
        description="Three ways to begin: build your foundation, grow with better follow-up, or strengthen how your operation runs. We agree the scope with you before you commit."
      />
      <section className="wrap section compact-top">
        <ServiceJourney />
        <div className="service-comparison" aria-label="Compare package inclusions">
          {services.map((s) => (
            <article className="service-comparison-row" key={s.slug}>
              <div className="comparison-stage">
                <span>{s.number}</span>
                <span>{s.meaning}</span>
              </div>
              <h2 className="service-stage-title"><TokaniIcon icon={serviceIcons[s.slug]} tone={serviceTones[s.slug]} size={28} />{s.stage}</h2>
              <p className="service-kind">{s.label}</p>
              <h3 className="service-subtitle">{s.short}</h3>
              <ul>
                {s.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="comparison-pricing">
                <p className="price">{s.price}</p>
                <p className="muted">{s.priceNote}</p>
                <Link className="text-link" href={`/services/${s.slug}`}>
                  Explore {s.stage} ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="notice">
          <h3>Help customers tell you what they need.</h3>
          <p>Collect relevant information before your team responds, with enquiry journeys designed around your services. Advanced functionality is scoped separately.</p>
          <Link className="text-link" href="/services/guided-enquiries">See how it works →</Link>
        </div>
        <div className="notice">
          <h3>Know what is included before you start.</h3>
          <p>
            Included hosting and software licences apply for the first 12
            months. Your written quotation confirms the exact scope, domain and
            email arrangements, licence allowances, support and renewal costs.
            Renewals and additional work are quoted separately.
          </p>
        </div>
      </section>
      <Cta title="Not sure which stage fits?" />
    </>
  );
}
