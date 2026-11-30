import Link from "next/link";
import TalaLekaShowcase from "../../components/tala-leka-showcase";
import { Breadcrumbs, Cta, PageIntro } from "../../components/ui";
import { pageMetadata } from "../../lib/seo";
import styles from "./logistics.module.css";

const path = "/products/logistics-fulfilment";

export const metadata = pageMetadata(
  "Logistics & Fulfilment Management Software for Fiji",
  "Last-mile delivery software for Fiji couriers, retailers and logistics operators: dispatch, driver app, proof of delivery, merchant reporting and offline mode in testing.",
  path,
);

const offlineSteps = [
  {
    title: "Prepare before departure",
    text: "While connected, drivers download their assigned deliveries and available order lists.",
  },
  {
    title: "Work without a signal",
    text: "Drivers open their prepared assignments, complete loading checks and save delivery outcomes, photos and recipient signatures on the device.",
  },
  {
    title: "Sync when connected",
    text: "Saved updates go to the system when connectivity returns. Dispatch can see the records after the system confirms them.",
  },
];

const workflow = [
  ["Receive an order", "Online store, telephone, email, messaging, social media or in-store."],
  ["Register delivery", "Capture the recipient, destination, order reference and instructions."],
  ["Plan and assign", "Organise delivery runs and assign work to drivers."],
  ["Collect and deliver", "Confirm pickup and record the handover or an exception."],
  ["Confirm the outcome", "Capture photographs and signatures where required."],
  ["Reconcile and report", "Review delivery records and prepare merchant statements."],
];

const features = [
  {
    title: "Order intake",
    text: "Register orders from online stores, calls, emails, messages or in-store sales in a consistent format.",
  },
  {
    title: "Dispatch and driver assignments",
    text: "Group deliveries into runs, assign drivers and see which jobs still need action.",
  },
  {
    title: "Driver app and proof of delivery",
    text: "Verify pickup and record the handover with photos and signatures where required. Review a proof-of-delivery summary for completed jobs.",
  },
  {
    title: "Delivery exceptions and returns",
    text: "Record partial and failed deliveries, log incidents and document returns to merchants.",
  },
  {
    title: "Offline driver operations",
    text: "Prepare assigned work while connected, save delivery evidence without a signal and synchronise on reconnection. Currently in Simulator testing.",
  },
  {
    title: "Delivery notifications",
    text: "Send configured email updates at relevant delivery milestones so teams and recipients can follow progress.",
  },
  {
    title: "Merchant access",
    text: "Give merchant teams access to their own orders, delivery outcomes and supporting records.",
  },
  {
    title: "Controlled access",
    text: "Separate dispatcher, driver and merchant access according to their responsibilities. Merchants can access their own records.",
  },
  {
    title: "Reports and reconciliation",
    text: "Review delivery activity, reconcile runs and prepare monthly merchant statements from the recorded work.",
  },
];

const benefits = [
  {
    title: "Bring every order channel into one workflow",
    text: "Keep the dispatch process consistent even when orders arrive through different channels.",
  },
  {
    title: "Make handovers easier to verify",
    text: "Give dispatchers and merchants a shared delivery record to answer questions about what arrived and what still needs follow-up.",
  },
  {
    title: "Keep customers and merchants informed",
    text: "Configured milestone notifications and recorded delivery outcomes help teams respond to delivery enquiries.",
  },
  {
    title: "Manage unsuccessful deliveries",
    text: "Document partial deliveries, failed attempts and returns so unresolved work is visible instead of lost in messages.",
  },
  {
    title: "Spend less time reconstructing a run",
    text: "Use recorded outcomes, exceptions and returns to reconcile completed work and prepare statements.",
  },
];

export default function LogisticsFulfilment() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: "Logistics & Fulfilment", href: path }]} />
      </div>
      <PageIntro
        eyebrow="Business platform · Controlled rollout"
        title="Logistics & Fulfilment Management System"
        description="Give your dispatchers, drivers and merchants one place to manage deliveries, from the first order to proof of delivery and monthly reporting."
        className={styles.intro}
      >
        <nav className={styles.links} aria-label="On this page">
          <a href="#workflow">How it works</a>
          <a href="#offline-driver-mode">Offline driver mode</a>
          <a href="#features">Feature summary</a>
          <a href="#benefits">Business benefits</a>
          <a href="#previews">System previews</a>
        </nav>
      </PageIntro>

      <section className={`section wrap ${styles.section}`} aria-labelledby="audience-title">
        <h2 id="audience-title">Built for the way delivery businesses work</h2>
        <p className={styles.summary}>Whether you deliver your own goods or fulfil orders for other businesses, bring the work into one organised delivery operation. An e-commerce website is not required.</p>
        <div className={styles.features}>
          <div><h3>Couriers and logistics SMEs</h3><p>Coordinate drivers, delivery runs, merchant accounts and completed work.</p></div>
          <div><h3>Retailers and online sellers</h3><p>Register customer orders and follow delivery outcomes without changing how you take sales.</p></div>
          <div><h3>Multi-merchant delivery operators</h3><p>Organise work for different businesses and give each merchant access to its own delivery records.</p></div>
        </div>
      </section>
      <section className={`section wrap ${styles.section}`} id="workflow" aria-labelledby="workflow-title">
        <h2 id="workflow-title">One connected delivery workflow</h2>
        <p className={styles.summary}>From the first order to the final delivery record.</p>
        <ol className={styles.steps}>
          {workflow.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className={styles.offline} id="offline-driver-mode" aria-labelledby="offline-title">
        <div className="wrap">
          <h2 id="offline-title">Keep working beyond mobile coverage</h2>
          <p className={styles.summary}>
            On rural and interior routes in Fiji, drivers can lose coverage between stops. Offline mode lets them keep working from their prepared assignments and capture evidence at the doorstep.
          </p>
          <ol className={styles.steps}>
            {offlineSteps.map(({ title, text }) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
          <p className={styles.summary}><strong>Example:</strong> A driver leaves Suva with prepared assignments for a rural route. Even when the signal drops, the driver can save delivery outcomes and evidence on the device. Dispatch receives the updates after reconnection and successful synchronisation.</p>
          <p className={styles.availability}><strong>Availability.</strong> Offline driver mode is being tested in the Simulator ahead of a live rollout.</p>
        </div>
      </section>

      <section className={`section wrap ${styles.section}`} id="features" aria-labelledby="features-title">
        <h2 id="features-title">Feature summary</h2>
        <div className={styles.features}>
          {features.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
        <p className={styles.note}>Orders are entered through a structured form. Direct connections to third-party sales channels can be scoped separately.</p>
      </section>

      <section className={`section wrap ${styles.section} ${styles.benefits}`} id="benefits" aria-labelledby="benefits-title">
        <div>
          <h2 id="benefits-title">Business benefits</h2>
          <p className={styles.summary}>For Fiji’s couriers, logistics operators and businesses that run their own deliveries or fulfil orders for multiple merchants.</p>
        </div>
        <div className={styles.benefitList}>
          {benefits.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <div id="previews">
        <TalaLekaShowcase />
        <div className="wrap"><p className={styles.note}>These previews show a client-specific implementation using fictional data, not a separate ready-to-deploy white-label instance. <Link className="text-link" href="/case-studies/tala-leka">Read the client case study ↗</Link></p></div>
      </div>
      <section className={`section wrap ${styles.section}`} aria-labelledby="fit-title">
        <h2 id="fit-title">Is this right for your business?</h2>
        <p className={styles.summary}>If your team manages deliveries through messages, spreadsheets or paper records, or needs to coordinate multiple drivers and merchants, talk to Tokani. We will assess your current workflow, branding, configuration and integration requirements before proposing a rollout.</p>
      </section>
      <Cta title="Discuss your delivery operations with Tokani." />
    </>
  );
}
