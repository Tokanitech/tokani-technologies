import type { Icon } from "@phosphor-icons/react";
import { AirplaneTiltIcon } from "@phosphor-icons/react/dist/ssr/AirplaneTilt";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { BuildingsIcon } from "@phosphor-icons/react/dist/ssr/Buildings";
import { BusIcon } from "@phosphor-icons/react/dist/ssr/Bus";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { CompassIcon } from "@phosphor-icons/react/dist/ssr/Compass";
import { HammerIcon } from "@phosphor-icons/react/dist/ssr/Hammer";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { PhoneCallIcon } from "@phosphor-icons/react/dist/ssr/PhoneCall";
import Image from "next/image";
import Link from "next/link";
import GuidedCta from "../../components/guided-cta";
import GuidedEnquiryDemo from "../../components/guided-enquiry-demo";
import { TokaniIcon, serviceIcons, serviceTones } from "../../components/tokani-icon";
import { Breadcrumbs, JsonLd } from "../../components/ui";
import { services } from "../../lib/content";
import { pageMetadata, siteUrl } from "../../lib/seo";
import styles from "./guided-enquiries.module.css";

export const metadata = pageMetadata(
  "Guided Enquiry & Lead Capture Solutions in Fiji",
  "Help customers send clearer service enquiries with custom guided forms, structured business notifications and optional CRM integrations from Tokani Technologies.",
  "/services/guided-enquiries",
);

const flow: [Icon, string, string][] = [
  [ChatCircleTextIcon, "Customer request", "“I need an airport transfer.”"],
  [ListChecksIcon, "Relevant questions", "Pickup, destination, passengers, luggage"],
  [ClipboardTextIcon, "Structured enquiry", "One clear summary in your inbox"],
  [PhoneCallIcon, "Business follow-up", "Your team replies with the next step"],
];

const missingDetails = ["Pickup location", "Destination", "Travel timing", "Number of passengers", "Luggage requirements"];
const guidedDetails = [
  ["Service", "Airport transfer"],
  ["Pickup", "Nadi Airport"],
  ["Destination", "Denarau"],
  ["Passengers", "Four"],
  ["Luggage", "Three bags"],
  ["Timing", "Next month"],
];
const benefits = [
  "Fewer unnecessary clarification questions",
  "Better-prepared customer requests",
  "Easier quotation preparation",
  "More consistent customer communication",
];

const industries: [Icon, string, string, string][] = [
  [CompassIcon, "Tour operators", "“Is the tour available?” leaves out who is coming and where they are staying.", "Collect tour preferences, passenger numbers and transfer needs before you check availability."],
  [AirplaneTiltIcon, "Travel agencies", "Consultants spend the first call finding out the basics of the trip.", "Collect itinerary preferences and the details needed to prepare a travel quote."],
  [BusIcon, "Transport companies", "A price depends on the route, the vehicle and the time.", "Collect pickup, destination, passengers and schedule in one request."],
  [HammerIcon, "Trades and construction", "It is hard to tell a small repair from a site visit.", "Collect the job scope, general location and timing before you call."],
  [BuildingsIcon, "Hotels and event venues", "Event requests arrive without guest numbers or catering needs.", "Collect event requirements, guests, catering and accommodation together."],
  [BriefcaseIcon, "Professional services", "The right person cannot prepare without knowing what the client needs.", "Collect the type of consultation and how the client prefers to be contacted."],
];

const pathways = {
  "website-development": {
    fit: "For businesses establishing their online presence.",
    scope: "A website with an agreed guided enquiry and email workflow. Custom journeys with conditional questions are scoped separately.",
  },
  "crm-workflows": {
    fit: "For businesses improving customer intake and follow-up.",
    scope: "Can include service-specific journeys, conditional questions, structured notifications, agreed CRM integration and follow-up.",
  },
  "custom-systems": {
    fit: "For more complex operational requirements.",
    scope: "Can include departmental routing, enquiry-to-quotation processes, operational integrations, reporting and automation.",
  },
} as const;

const questions: [string, string][] = [
  ["Can this work with my existing website?", "Often, yes. It depends on how your website is built and who manages it. We check that first, then recommend adding to it or replacing the enquiry page."],
  ["Do I need a CRM?", "No. Enquiries can arrive in the business email you use now. A CRM is worth adding when your team needs to track follow-up across many enquiries."],
  ["Can I start with email and add integrations later?", "Yes. That is often the most practical start. CRM, quotation and other integrations are agreed and quoted separately when you need them."],
  ["Can the questions change depending on the service selected?", "Yes. That is what the example above shows. We agree the questions with you, based on what your team needs to know."],
  ["Can enquiries go to different departments?", "Yes, where routing is part of the agreed scope. For example, group requests can go to one team and general questions to another."],
  ["Can customers receive a branded acknowledgement?", "Yes. After the email provider accepts your notification, the system can send the customer an acknowledgement with your branding and a summary. Acceptance by the provider does not guarantee delivery to an inbox."],
  ["Can this connect to my quotation process?", "It can. Structured answers make a quote easier to prepare. Connecting them to a quotation system is custom work that we scope with you."],
  ["Does an enquiry automatically confirm a booking?", "No. An enquiry is a request for your team to review. It is not a confirmed booking, quotation or payment."],
  ["How is customer information protected?", "We ask only for what your team needs, check submissions on the server and add spam protection. Access, retention and privacy wording are agreed for each project. No system can be guaranteed completely secure."],
  ["How much does a guided enquiry system cost?", "It depends on the number of services, the questions and any integrations, so we quote after understanding your process. Yavu, Tubu and Qaqa package prices are on the services page. Advanced enquiry functionality, integrations, support and renewals are quoted separately."],
];

export default function GuidedEnquiries() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Guided enquiries", href: "/services/guided-enquiries" }]} />
      </div>

      <section className={`wrap ${styles.hero}`}>
        <div>
          <p className="eyebrow">Guided Enquiries · Built in Fiji</p>
          <h1>Better enquiries. Less back-and-forth.</h1>
          <p className={`lead ${styles.heroLead}`}>
            Give your customers an easier way to request your services, while giving your team the information needed to respond.
          </p>
          <div className={styles.heroActions}>
            <a className="button" href="#demo">Try an example</a>
            <GuidedCta placement="hero" className={`button ${styles.secondary}`}>Discuss your business</GuidedCta>
          </div>
        </div>
        <ol className={styles.flow} aria-label="How a guided enquiry works">
          {flow.map(([icon, title, text]) => (
            <li key={title}>
              <TokaniIcon icon={icon} variant="tile" tone="blue" />
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="demo" className={styles.demo} aria-labelledby="demo-heading">
        <div className="wrap">
          <div className={styles.intro}>
            <h2 id="demo-heading">Try it as your customer would.</h2>
            <p>Choose an industry and answer a few questions. The questions change with your answers, then you see what the customer and the business each receive.</p>
          </div>
          <GuidedEnquiryDemo />
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="compare-heading">
        <div className={styles.intro}>
          <h2 id="compare-heading">From a message to a useful request.</h2>
          <p>The same customer, asked in two ways. Both examples are illustrative.</p>
        </div>
        <div className={styles.compare}>
          <div className={styles.before}>
            <h3>Traditional enquiry</h3>
            <p className={styles.bubble}>“Hi, how much for a transfer?”</p>
            <p className={styles.compareLabel}>Your staff may still need to ask for:</p>
            <ul>{missingDetails.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={styles.after}>
            <h3>Guided enquiry</h3>
            <dl>{guidedDetails.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <p>Your staff have a clearer starting point for checking availability and preparing a response.</p>
          </div>
        </div>
        <div className={styles.benefits}>
          <h3>What it is designed to give you</h3>
          <ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.ruled}`} aria-labelledby="industry-heading">
        <div className={styles.intro}>
          <h2 id="industry-heading">Built around your business.</h2>
          <p>We agree the questions with your team. These examples show where a guided enquiry can help.</p>
        </div>
        <ul className={styles.industries}>
          {industries.map(([icon, name, problem, benefit]) => (
            <li key={name}>
              <TokaniIcon icon={icon} tone="blue" size={26} />
              <h3>{name}</h3>
              <p>{problem}</p>
              <p>{benefit}</p>
            </li>
          ))}
        </ul>

        <div className={styles.caseStudy}>
          <figure>
            <div className={styles.caseImage}>
              <Image
                src="/portfolio/unravel-experiences-20260920.jpg"
                alt="Unravel Viti website page for cultural tours from Suva"
                fill
                sizes="(max-width: 960px) calc(100vw - 40px), 520px"
              />
            </div>
            <figcaption>The Unravel Viti website, designed and developed by Tokani.</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Client work</p>
            <h3>How Unravel Viti receives enquiries</h3>
            <p>Unravel Viti offers cultural experiences, airport transfers and custom itineraries. Its reservations team needs different information for each one.</p>
            <dl>
              <div><dt>For the customer</dt><dd>Four short steps: Discover, Plan, Connect and Review. The questions follow the service they choose, and undecided details can be left blank.</dd></div>
              <div><dt>For the team</dt><dd>A structured request arrives in the reservations email the team already uses, with no new CRM to learn.</dd></div>
              <div><dt>Afterwards</dt><dd>The customer is sent a branded acknowledgement with their details and an invitation to reply with corrections.</dd></div>
            </dl>
            <div className={styles.links}>
              <Link className="text-link" href="/case-studies/unravel-viti">Read the case study →</Link>
              <a className="text-link" href="https://unravelfiji.com.fj/" target="_blank" rel="noreferrer">Visit the website ↗<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            <p className={styles.also}>
              For JAD Travel, Tokani connected eight enquiry types to the reservations team, each with its own subject line and a branded acknowledgement. <Link href="/case-studies/jad">See the JAD Travel case study</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.offer} aria-labelledby="offer-heading">
        <div className="wrap">
          <div className={styles.intro}>
            <h2 id="offer-heading">Make your website work harder.</h2>
            <p>Guided Enquiries is something we design and build for you as part of a Tokani service. It is not a form builder you subscribe to.</p>
          </div>
          <div className={styles.pathways}>
            {services.map((service) => (
              <article key={service.slug} data-tone={serviceTones[service.slug]}>
                <h3><TokaniIcon icon={serviceIcons[service.slug]} tone={serviceTones[service.slug]} size={26} />{service.stage} <span>{service.meaning}</span></h3>
                <p><strong>{pathways[service.slug].fit}</strong></p>
                <p>{pathways[service.slug].scope}</p>
                <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.stage} →</Link>
              </article>
            ))}
          </div>
          <p className={styles.note}>Advanced enquiry functionality is scoped around your requirements and confirmed in your written quotation. Not every project includes CRM, analytics, automation or quotation tools. Results depend on the implementation, customer demand and your team’s follow-up.</p>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.faq}`} aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common questions</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <p className={styles.faqLink}><Link className="text-link" href="/engineering-assurance">How we test and maintain our work →</Link></p>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Guided Enquiries",
        serviceType: "Custom guided enquiry forms and customer enquiry workflows",
        description: "Custom guided enquiry journeys designed around a business's services, with structured business notifications and agreed integrations.",
        url: `${siteUrl}/services/guided-enquiries`,
        provider: { "@id": `${siteUrl}/#organisation` },
        areaServed: { "@type": "Country", name: "Fiji" },
      }} />

      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <h2>What could a better enquiry process do for your business?</h2>
            <p>Tell us how your customers currently enquire about your services. We will help you identify a practical way to improve the process.</p>
          </div>
          <div className={styles.closingActions}>
            <GuidedCta placement="closing" className="button button-white">Discuss your enquiry process</GuidedCta>
            <Link href="/services">Explore Tokani’s services →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
