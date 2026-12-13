import Link from "next/link";
import { Breadcrumbs, PageIntro, Cta } from "../components/ui";
import { services } from "../lib/content";
import { pageMetadata } from "../lib/seo";
import styles from "./pricing.module.css";

export const metadata = pageMetadata("Website & Business System Pricing in Fiji", "Compare Yavu and Tubu website packages, custom applications, logistics software and ongoing care from Tokani Technologies.", "/pricing");

export default function Pricing() {
  return <>
    <div className="wrap"><Breadcrumbs items={[{label:"Pricing",href:"/pricing"}]} /></div>
    <PageIntro eyebrow="Yavu. Tubu. Qaqa." title="Technology that grows with you." description="Start with what your business needs today. All prices are in Fiji dollars (FJD)."/>
    <section className="section wrap compact-top">
      <div className={styles.cards}>
        {services.map((s,i)=><article key={s.slug} className={styles.card} data-stage={s.stage}>
          <p className="eyebrow">{s.meaning}</p><h2>{s.stage}</h2><p>{s.short}</p>
          <div className={styles.price}>{s.price}</div><p className="muted">{s.priceNote}</p>
          <ul>{s.includes.map(item=><li key={item}>{item}</li>)}</ul>
          <Link className="button" href={"/contact?plan="+s.stage.toLowerCase()}>{i===2?"Request a quotation":"Discuss "+s.stage} ↗</Link>
          <Link className="text-link" href={"/services/"+s.slug}>Explore the service →</Link>
        </article>)}
      </div>
      <p className="muted">Specified hosting and email licences are included for the first 12 months for Yavu and Tubu. Domain registration, renewals, optional software and additional work are confirmed in your written quotation. Existing agreements remain unchanged.</p>
    </section>
    <section className="section wrap compact-top">
      <p className="eyebrow">Beyond websites</p><h2>Business platforms & custom applications</h2>
      <div className={styles.solutions}>
        <article className={styles.card}><p className="eyebrow">Configurable business platform</p><h3>Logistics & Fulfilment Management System</h3><div className={styles.price}>Request a quote</div><p>White-label delivery management for logistics operators and businesses, based on the platform developed for Unravel Viti.</p><ul><li>Merchant and dispatch management</li><li>Mobile driver workflows and digital proof of delivery</li><li>Threshold-based dispatch and reporting</li><li>Offline driver capability under controlled testing</li></ul><p className="muted">Controlled rollout. Setup, usage, hosting, training and support are scoped individually.</p><Link className="button" href="/contact?plan=logistics">Request a quotation ↗</Link><Link className="text-link" href="/products/logistics-fulfilment#simulator">Explore Simulator access ↗</Link><Link className="text-link" href="/case-studies/tala-leka">See the Tala Leka case study →</Link></article>
        <article className={styles.card}><p className="eyebrow">Custom development</p><h3>Custom & customer-facing app design</h3><div className={styles.price}>Request a quote</div><p>Design and development around your customers, staff and operational workflows.</p><ul><li>Responsive web applications and progressive web apps</li><li>Customer portals and guided service journeys</li><li>Internal workflows, dashboards and integrations</li><li>Discovery, prototyping, testing and handover</li></ul><p className="muted">Native app requirements and app-store delivery are assessed separately; no fixed price is implied.</p><Link className="button" href="/contact?plan=qaqa">Discuss your application ↗</Link><Link className="text-link" href="/our-work">Explore our work →</Link></article>
      </div>
    </section>
    <section className="section wrap compact-top"><p className="eyebrow">Make it yours</p><h2>Optional services & ongoing care</h2><div className={styles.solutions}><article className={styles.card}><h3>Extend your solution</h3><p>CRM configuration, booking and payment integrations, content management, additional mailboxes and automation. Each is quoted according to your needs.</p></article><article className={styles.card}><h3>Website care</h3><p>Hosting renewals, technical maintenance, monitoring, updates and reporting can be agreed separately. Support scope and recurring costs are confirmed before you commit.</p></article></div></section>
    <section className="section wrap compact-top"><h2>Frequently asked questions</h2><div className={styles.faq}>{[["Do I need CRM?","No. We recommend it only when it helps your business."],["Can I upgrade later?","Yes. Additional features are scoped and quoted when needed."],["What happens after the first year?","Your quotation identifies the included services and their renewal arrangements."],["Do you work with existing websites?","Yes, subject to an assessment of the existing website and your requirements."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <Cta title="Not sure where to start?" />
  </>;
}
