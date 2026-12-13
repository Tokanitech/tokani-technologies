import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs, Cta, PageIntro } from "../components/ui";
import { pageMetadata } from "../lib/seo";
import styles from "./catalogue.module.css";

export const metadata = pageMetadata(
  "Tokani Products — Practical Tools for Fiji",
  "Explore logistics and fulfilment management software, Tokani Careers, Quote My Job, Afterglow and TravelOps. See public tools and products in development.",
  "/products",
);

const products = [
  { id: "travelops", name: "TravelOps", category: "Transport operations", status: "In development", description: "A platform being developed to connect transport requests, bookings, scheduling, dispatch and completion records for operators and organisations.", note: "Planned functionality; availability depends on development and testing.", href: "/contact", action: "Discuss TravelOps", external: false },
  { id: "careers", name: "Tokani Careers", category: "Education & guidance", status: "Public platform", description: "A free Fiji-focused tool for students, parents and teachers to explore school subjects, careers and study pathways.", note: "Confirm programme and admission requirements with the relevant institution.", href: "https://careers.tokani.com.fj", action: "Explore Tokani Careers", external: true },
  { id: "quote-my-job", name: "Quote My Job", category: "Business productivity", status: "Public tool", description: "A practical job-costing and pricing tool for builders and tradespeople to estimate costs before deciding what to charge.", note: "Estimates depend on the figures you enter. Check costs before issuing a quote.", href: "https://quotemyjob.tokani.com.fj", action: "Explore Quote My Job", external: true },
  { id: "afterglow", name: "Afterglow", category: "Creative technology", status: "Experimental web app", description: "A browser-based audio visualiser that transforms microphone input into reactive visual effects for music and ambient sound.", note: "Microphone permission required. Responsiveness varies by device and browser.", href: "https://afterglow.tokani.com.fj", action: "Try Afterglow", external: true },
] as const;

export default function Products() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ label: "Products", href: "/products" }]} /></div>
      <PageIntro eyebrow="Built by Tokani" title="Practical products. Real possibilities." description="Explore our business platforms, public tools and experimental projects. Each is labelled with its current stage of development." />
      <section className={`wrap ${styles.catalogue}`} aria-label="Tokani product catalogue">
        <article className={styles.featured} id="logistics-fulfilment">
          <div>
            <p className={styles.kicker}>Featured business platform</p>
            <span className={styles.badge}>Controlled rollout</span>
            <h2>Logistics &amp; Fulfilment Management System</h2>
            <p>Every order channel. One delivery operation. A white-label platform for delivery businesses, retailers and organisations managing last-mile fulfilment.</p>
            <ul>
              <li>Structured intake from online stores, phone calls, email, social media, messaging apps and in-store sales.</li>
              <li>Merchant management, dispatch, rural order grouping and driver workflows.</li>
              <li>Digital proof of delivery, reporting and offline driver mode under Simulator testing.</li>
            </ul>
            <p>An e-commerce website is not required. Direct integration with third-party sales channels is not implied and requires separate scoping.</p>
            <div className={styles.actions}>
              <Link className="button button-white" href="/products/logistics-fulfilment">Explore the platform ↗</Link>
              <Link href="/products/logistics-fulfilment#simulator">Request Simulator access →</Link>
            </div>
          </div>
          <div>
            <div className={styles.visual}><Image src="https://res.cloudinary.com/gbsz4bq3/image/upload/v1795688723/tala-leka/simulation-operations-2026.png" alt="Logistics management dashboard in the simulation environment" fill sizes="(max-width: 760px) 90vw, 45vw" /></div>
            <p className={styles.caption}>Simulation environment · Illustrative data</p>
          </div>
        </article>
        <div className={styles.sectionTitle}><p className="eyebrow">Explore our catalogue</p><h2>More from Tokani</h2><p>Purpose-built tools for business, education and everyday use.</p></div>
        <div className={styles.grid}>
          {products.map(product => (
            <article key={product.id} id={product.id} className={styles.card}>
              <div className={styles.visual}>
                {product.id === "careers" ? <Image src="/portfolio/portfolio-careers.jpg" alt="Tokani Careers interface" fill sizes="(max-width: 760px) 90vw, 45vw" /> :
                  product.id === "quote-my-job" ? <Image src="/portfolio/portfolio-quote-my-job.svg" alt="Quote My Job costing tool" fill sizes="(max-width: 760px) 90vw, 45vw" /> :
                  product.id === "travelops" ? <div className={styles.diagram}><strong>TravelOps</strong><div className={styles.steps}>{["Request","Schedule","Dispatch","Report"].map(step => <span key={step}>{step}</span>)}</div><small>Planned workflow</small></div> :
                  <div className={`${styles.diagram} ${styles.audio}`}><strong>Afterglow</strong><svg viewBox="0 0 300 90" aria-hidden="true">{Array.from({length:30},(_,i)=>{const h=12+Math.abs(Math.sin(i*.65)*Math.cos(i*.23))*70;return <rect key={i} x={i*10+2} y={(90-h)/2} width="5" height={h} rx="2" fill={i%3===0?"#4db6e2":i%3===1?"#a78bfa":"#f472b6"}/>})}</svg><small>Audio visualisation concept</small></div>}
              </div>
              <div className={styles.body}>
                <span className={styles.badge}>{product.status}</span>
                <p className={styles.kicker}>{product.category}</p>
                <h3>{product.name}</h3><p>{product.description}</p><p className={styles.note}>{product.note}</p>
                {product.external ? <a className="text-link" href={product.href} target="_blank" rel="noreferrer">{product.action} ↗<span className="sr-only"> (opens in a new tab)</span></a> : <Link className="text-link" href={product.href}>{product.action} ↗</Link>}
              </div>
            </article>
          ))}
        </div>
        <aside className={styles.noteBox}><p>Looking for a custom application or website? <Link href="/pricing">Explore our services and pricing →</Link></p><p>The FNU Programme Finder is a Tokani demonstration, not an official FNU platform. <Link href="/our-work">View our work →</Link></p></aside>
      </section>
      <Cta />
    </>
  );
}
