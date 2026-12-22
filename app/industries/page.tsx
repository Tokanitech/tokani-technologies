import Image from "next/image";
import Link from "next/link";
import { IndustryPathway } from "../components/industry";
import { Breadcrumbs, Cta, PageIntro } from "../components/ui";
import { industryPathways, tourismPath } from "../lib/industries";
import { pageMetadata } from "../lib/seo";
import styles from "./industries.module.css";

export const metadata = pageMetadata(
  "Industries We Help in Fiji",
  "How Tokani helps tourism and travel, transport and logistics, small businesses, education and larger organisations in Fiji with websites and business systems.",
  "/industries",
);

export default function Industries() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />
      </div>
      <PageIntro
        eyebrow="Who we help"
        title="Every business works differently."
        description="Find the description closest to yours. It is a starting point for a conversation, not a fixed package."
      />
      <section className="wrap section compact-top">
        <div className={styles.lead}>
          <div>
            <h2>Tourism and travel</h2>
            <p>
              Tour operators, transfer companies, travel agencies, guides, homestays and community tourism. Most of the client websites we have built are for travel and tourism businesses.
            </p>
            <Link className="button" href={tourismPath}>See how we help tourism businesses</Link>
          </div>
          <figure className={styles.figure}>
            <div className={styles.image}>
              <Image
                src="/portfolio/unravel-experiences-20260920.jpg"
                alt="Unravel Viti website page for cultural tours from Suva"
                fill
                sizes="(max-width: 960px) calc(100vw - 40px), 570px"
              />
            </div>
            <figcaption>Unravel Viti’s website, designed and built by Tokani.</figcaption>
          </figure>
        </div>
        {industryPathways.map((pathway) => <IndustryPathway key={pathway.id} pathway={pathway} />)}
      </section>
      <Cta title="Don’t see your industry? Tell us how you work." />
    </>
  );
}
