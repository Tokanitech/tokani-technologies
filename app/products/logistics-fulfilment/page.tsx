import Link from "next/link";
import AvailabilityLabel from "../../components/availability-label";
import { Breadcrumbs, PageIntro } from "../../components/ui";
import { pageMetadata } from "../../lib/seo";
import { simulatorEnquiryPath } from "../../lib/simulator-enquiry";
import styles from "./logistics.module.css";
import DeliveryStory from "./delivery-story";
import ConnectedStory from "../../components/connected-story";

const path = "/products/logistics-fulfilment";

export const metadata = pageMetadata(
  "MaiDelivery — Logistics & Fulfilment Management Software for Fiji",
  "Explore Tokani’s last-mile software for Fiji, with grouped rural dispatch, per-order proof of delivery and an offline driver mode.",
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
    text: "Updates saved on the phone stay pending until the system confirms them. Drivers can check their sync status after reconnecting, and dispatch sees the confirmed records.",
  },
];

const features = [
  {
    title: "Order intake",
    text: "Merchant staff register orders from any sales channel, attach a PDF or photo of the item list, and enter directions for approved service areas.",
  },
  {
    title: "Dispatch and driver assignments",
    text: "Group deliveries into runs, assign drivers and see which jobs still need action.",
  },
  {
    title: "Driver app and proof of delivery",
    text: "Verify pickup and record the handover with photos and signatures where required. Each order keeps its own proof of delivery, even when several orders share a run.",
  },
  {
    title: "Delivery exceptions and returns",
    text: "Record partial and failed deliveries, log incidents and document returns to merchants.",
  },
  {
    title: "Merchant access",
    text: "Give merchant teams access to their own orders, delivery outcomes and supporting records.",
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
    title: "Spend less time reconstructing a run",
    text: "Use recorded outcomes, exceptions and returns to reconcile completed work and prepare statements.",
  },
];

export default function LogisticsFulfilment() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: "MaiDelivery", href: path }]} />
      </div>
      <PageIntro
        eyebrow="MaiDelivery · Delivery & fulfilment"
        title="MaiDelivery — Goods & fulfilment management"
        description="Delivery management software designed for courier and logistics operators, bringing order intake, dispatch, proof of delivery and reporting into one workflow."
        className={styles.intro}
      >
        <p className={styles.readiness}><AvailabilityLabel product="maidelivery" /></p>
        <nav className={styles.links} aria-label="On this page">
          <a href="#threshold-dispatch">Threshold-based dispatch</a>
          <a href="#offline-driver-mode">Offline driver mode</a>
          <a href="#features">Feature summary</a>
          <a href="#benefits">Business benefits</a>
          <a href="#simulator">Simulator access</a>
        </nav>
        <ConnectedStory centre="Delivery" caption="One connected operation · Explore the roles" items={[
          {name:"Merchant",detail:"Register orders and follow delivery outcomes within the merchant account."},
          {name:"Dispatch",detail:"Organise delivery runs, assign drivers and review exceptions."},
          {name:"Driver",detail:"Collect goods and record the delivery outcome and evidence."},
          {name:"Reporting",detail:"Reconcile completed work and prepare merchant statements."}
        ]} />
      </PageIntro>

      <section className={`section wrap ${styles.section} ${styles.benefits}`} id="threshold-dispatch" aria-labelledby="dispatch-title">
        <div>
          <h2 id="dispatch-title">Threshold-based dispatch for rural routes</h2>
          <p className={styles.summary}>Group demand by village or district before committing a driver and vehicle to a run.</p>
        </div>
        <div className={styles.benefitList}>
          <div>
            <h3>Standard orders</h3>
            <p>Eligible orders build up in a queue. For example, a group can be set at five distinct shoppers for a village or ten for a district. Repeat orders from the same shopper count once. Dispatch reviews and releases the group, then assigns it to a run.</p>
          </div>
          <div>
            <h3>Premium orders</h3>
            <p>Premium orders bypass the Standard threshold and go through a separate dispatch path. Dispatch still controls assignment and timing.</p>
          </div>
        </div>
      </section>

      <section className={styles.offline} id="offline-driver-mode" aria-labelledby="offline-title">
        <div className="wrap">
          <h2 id="offline-title">Keep working beyond mobile coverage</h2>
          <p className={styles.summary}>
            On rural and interior routes in Fiji, drivers can lose coverage between stops. Offline mode lets them keep working from their prepared assignments and capture evidence at the doorstep.
          </p>
          <DeliveryStory />
          <ol className={styles.steps}>
            {offlineSteps.map(({ title, text }) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
          <p className={styles.availability}><strong>See it for yourself.</strong> Try offline driver mode with fictional deliveries in the Simulator, or <Link href="/contact">ask us about availability and fit</Link>.</p>
        </div>
      </section>

      <section className={`section wrap ${styles.section}`} id="features" aria-labelledby="features-title">
        <p className="eyebrow">From order to outcome</p>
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

      <section className={`section wrap ${styles.section} ${styles.benefits}`} id="simulator" aria-labelledby="simulator-title">
        <div>
          <h2 id="simulator-title">Try the workflow in the Simulator</h2>
          <p className={styles.summary}>Request a guided walkthrough or role-based training access, subject to availability. The Simulator uses fictional deliveries in separate Management and Driver workspaces.</p>
        </div>
        <div>
          <p>Practise entering and assigning an order, capturing proof in the Driver app, and checking what reaches dispatch after the driver reconnects. Your team can also rehearse partial deliveries and returns.</p>
          <Link className="button" href={simulatorEnquiryPath}>Request Simulator access</Link>
        </div>
      </section>
    </>
  );
}
