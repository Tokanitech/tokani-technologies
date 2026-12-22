import Image from "next/image";
import Link from "next/link";
import ClientWork from "./components/home-client-work";
import HomeIndustries from "./components/home-industries";
import HomeProductHighlight from "./components/home-product-highlight";
import ServicePathways from "./components/home-service-pathways";
import { Cta } from "./components/ui";
import { pageMetadata } from "./lib/seo";
import styles from "./home.module.css";

// Rebuilt daily so search results past their review date are relabelled without a deployment.
export const revalidate = 86400;

export const metadata = pageMetadata(
  "Websites & Business Systems in Fiji",
  "Tokani builds websites and business systems that help Fiji businesses reach customers, stay organised and grow, from tourism operators and shops to transport companies and schools.",
  "/",
);

const principles = [
  ["Understand the problem.", "We start with your customers, your team and how the work is done today."],
  ["Keep the solution practical.", "We recommend the simplest option that does the job, and agree scope and cost first."],
  ["Build something useful.", "We build in manageable steps and check each one against the work it has to support."],
];

export default function Home() {
  return (
    <>
      <section className={`wrap ${styles.hero}`} id="top">
        <div>
          <p className="eyebrow">Built in Fiji · Your friend in technology</p>
          <h1>Technology that helps your business grow.</h1>
          <p className={`lead ${styles.heroLead}`}>
            We build websites and business systems for Fiji businesses, from tour operators and shops to transport companies and schools. Reach your customers, stay organised and spend less time on admin.
          </p>
          <div className={styles.heroActions}>
            <Link className="button" href="/contact">Start an enquiry</Link>
            <Link className={`button ${styles.secondary}`} href="/services">See how we help</Link>
          </div>
        </div>
        <figure className={styles.heroFigure}>
          <div className={styles.heroImage}>
            <Image
              src="/portfolio/unravel-home-20260920.jpg"
              alt="Unravel Viti website homepage, showing the community team inside a Fijian bure"
              fill
              priority
              fetchPriority="high"
              // Phones get a file slightly below full density: a lighter first load matters more here than fine screenshot text.
              sizes="(max-width: 640px) 70vw, (max-width: 960px) calc(100vw - 64px), 650px"
            />
          </div>
          <figcaption>
            Unravel Viti’s website, designed and built by Tokani.
          </figcaption>
        </figure>
      </section>
      <ServicePathways />
      <HomeIndustries />
      <HomeProductHighlight />
      <ClientWork />
      <section className={styles.why} id="approach" aria-labelledby="approach-heading">
        <div className="wrap">
          <div className={styles.sectionIntro} id="story">
            <p className="eyebrow">Why Tokani</p>
            <h2 id="approach-heading">We understand your business before we build your technology.</h2>
            <p>
              Tokani means friend. We listen, explain the options in plain language and tell you when something simpler will do.
            </p>
          </div>
          <ol className={styles.principles} role="list">
            {principles.map(([title, copy]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <div className={styles.proof}>
            <div>
              <h3>Guided business enquiries</h3>
              <p>Customers explain what they need, your team receives a structured request and the customer gets a branded acknowledgement.</p>
              <Link className="text-link" href="/services/guided-enquiries">See guided enquiries →</Link>
            </div>
            <div>
              <h3>Engineering &amp; assurance</h3>
              <p>Secure development, structured testing and verified releases, with maintenance agreed as part of the scope.</p>
              <Link className="text-link" href="/engineering-assurance">How we verify our work →</Link>
            </div>
          </div>
          <Link className="section-link" href="/about#approach">Our story and how we work →</Link>
        </div>
      </section>
      <div id="contact">
        <Cta title="Let’s work out what your business needs." />
      </div>
    </>
  );
}
