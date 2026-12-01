import { Breadcrumbs, Cta, PageIntro } from "../../components/ui";
import { pageMetadata } from "../../lib/seo";
import styles from "./logistics.module.css";
import DeliveryStory from "./delivery-story";
import ConnectedStory from "../../components/connected-story";

const path = "/products/logistics-fulfilment";

export const metadata = pageMetadata(
  "Logistics & Fulfilment Management Software for Fiji",
  "Manage merchant orders, dispatch, delivery evidence and reporting in one system. Explore Tokani’s last-mile software and offline driver mode in testing.",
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
        <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: "Logistics & Fulfilment", href: path }]} />
      </div>
      <PageIntro
        eyebrow="Business platform · Controlled rollout"
        title="Logistics & Fulfilment Management System"
        description="Give your dispatchers, drivers and merchants one place to manage deliveries, from the first order to proof of delivery and monthly reporting."
        className={styles.intro}
      >
        <nav className={styles.links} aria-label="On this page">
          <a href="#offline-driver-mode">Offline driver mode</a>
          <a href="#features">Feature summary</a>
          <a href="#benefits">Business benefits</a>
        </nav>
        <ConnectedStory centre="Delivery" caption="One connected operation · Explore the roles" items={[
          {name:"Merchant",detail:"Register orders and follow delivery outcomes within the merchant account."},
          {name:"Dispatch",detail:"Organise delivery runs, assign drivers and review exceptions."},
          {name:"Driver",detail:"Collect goods and record the delivery outcome and evidence."},
          {name:"Reporting",detail:"Reconcile completed work and prepare merchant statements."}
        ]} />
      </PageIntro>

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
          <p className={styles.availability}><strong>Availability.</strong> Offline driver mode is being tested in the Simulator ahead of a live rollout.</p>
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
        <div className={styles.channelExplorer}>
          <ConnectedStory
            centre="Intake"
            caption="How orders reach the delivery queue"
            items={[
              { name: "Online stores", detail: "Register the order using the details from the online sale." },
              { name: "Phone calls", detail: "Record the order and confirm the delivery details during the call." },
              { name: "Email", detail: "Use the order and delivery details provided in the email." },
              { name: "Social media", detail: "Register the sale once the order and delivery details are confirmed." },
              { name: "Messaging apps", detail: "Use the confirmed order details from the conversation to register the delivery." },
              { name: "In-store sales", detail: "Register the delivery at the point of sale using the customer's delivery details." },
            ]}
          />
        </div>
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

      <Cta title="Let’s talk about your delivery operation." />
    </>
  );
}
