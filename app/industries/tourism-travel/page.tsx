import Image from "next/image";
import Link from "next/link";
import { AudienceTable, CustomerJourney } from "../../components/industry";
import { Breadcrumbs, Cta, JsonLd, PageIntro } from "../../components/ui";
import { tourismAudiences, tourismJourney, tourismPath } from "../../lib/industries";
import { pageMetadata, siteUrl } from "../../lib/seo";
import styles from "../industries.module.css";

const description =
  "Websites, guided enquiries and booking administration for Fiji tour operators, transfer companies, travel agencies, guides, homestays and community tourism.";

export const metadata = pageMetadata("Tourism & Travel Technology in Fiji", description, tourismPath);

const work = [
  { slug: "unravel-viti", name: "Unravel Viti", copy: "A community-led tourism website with a guided enquiry for experiences and transfers." },
  { slug: "jad", name: "JAD Travel", copy: "A website for corporate, group, medical and visa travel, with enquiry forms sent to the reservations team." },
  { slug: "dfc", name: "Discount Flight Centre", copy: "Fare guidance and a travel planner that help customers prepare before they ask for a quote." },
  { slug: "macquarie", name: "Macquarie Travelworld", copy: "A corporate travel website with a page for each main service." },
];

export default function TourismTravel() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs
          items={[
            { label: "Industries", href: "/industries" },
            { label: "Tourism and travel", href: tourismPath },
          ]}
        />
      </div>
      <PageIntro
        eyebrow="Tourism and travel in Fiji"
        title="More time with guests. Less time on admin."
        description="We help Fiji tourism and travel businesses get found, answer enquiries properly and keep each booking organised, from the first message to the final receipt."
      >
        <div className="actions">
          <Link className="button" href="/contact">Tell us about your business</Link>
        </div>
      </PageIntro>

      <section className="wrap section compact-top" aria-labelledby="who-heading">
        <div className={styles.intro}>
          <h2 id="who-heading">Start with what slows you down.</h2>
          <p>You do not need everything at once. These are common starting points.</p>
        </div>
        <AudienceTable audiences={tourismAudiences} />
      </section>

      <section className={styles.band} aria-labelledby="journey-heading">
        <div className={`wrap ${styles.section}`}>
          <div className={styles.intro}>
            <h2 id="journey-heading">From first search to final receipt.</h2>
            <p>
              Here is how the steps can fit together. The label on each step shows how we would approach it, because not every business needs every step and not every step is delivered the same way.
            </p>
          </div>
          <CustomerJourney steps={tourismJourney} />
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="fit-heading">
        <div className={styles.intro}>
          <h2 id="fit-heading">Built around how you already work.</h2>
        </div>
        <dl className={styles.start}>
          <div>
            <dt>Keep the channels that work</dt>
            <dd>
              If guests reach you on Facebook, WhatsApp or through agents, keep using them. A website gives those guests one clear place to check the details and enquire.
            </dd>
          </div>
          <div>
            <dt>Begin with a website</dt>
            <dd>
              For a small operator, Yavu is a sensible first step: a professional website, business email and a guided enquiry agreed with you.
              <br />
              <Link className="text-link" href="/services/website-development">See what Yavu includes →</Link>
            </dd>
          </div>
          <div>
            <dt>Respect the community</dt>
            <dd>
              Stories, photographs and cultural content should be published only with permission from the people they belong to. We agree who approves them before the site goes live.
            </dd>
          </div>
        </dl>
      </section>

      <section className={styles.band} aria-labelledby="tourism-work-heading">
        <div className={`wrap ${styles.section}`}>
          <div className={`${styles.lead} ${styles.workLead}`}>
            <div>
              <h2 id="tourism-work-heading">Travel businesses we have worked with.</h2>
              <p>Each case study explains what the business needed, what we built and what we can and cannot show about the results.</p>
            </div>
            <figure className={styles.figure}>
              <div className={styles.image}>
                <Image
                  src="/portfolio/portfolio-jad.jpg"
                  alt="JAD Travel website homepage"
                  fill
                  sizes="(max-width: 960px) calc(100vw - 40px), 570px"
                />
              </div>
              <figcaption>JAD Travel’s website, built and later revamped by Tokani.</figcaption>
            </figure>
          </div>
          <ul className={styles.work} role="list">
            {work.map((item) => (
              <li key={item.slug}>
                <Link href={`/case-studies/${item.slug}`}>{item.name}</Link>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Websites and business systems for tourism and travel",
          serviceType: "Website development and business systems",
          description,
          url: `${siteUrl}${tourismPath}`,
          provider: { "@id": `${siteUrl}/#organisation` },
          areaServed: { "@type": "Country", name: "Fiji" },
          audience: { "@type": "BusinessAudience", audienceType: "Tourism and travel businesses" },
        }}
      />

      <Cta title="Tell us what a normal booking looks like." />
    </>
  );
}
