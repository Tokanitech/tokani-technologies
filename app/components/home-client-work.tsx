import Image from "next/image";
import Link from "next/link";
import { projects } from "../lib/content";
import { clientSearchVisibility, searchVisibilityAnchor, searchVisibilitySummary } from "../lib/search-visibility";
import styles from "../home.module.css";

// Wording follows the published case studies. Benefits describe what the work
// was designed to do; no measured customer outcome is claimed. A dated search result
// appears only when it is verified and approved in app/lib/search-visibility.ts.
const featured = [
  {
    slug: "tala-leka",
    alt: "Tala Leka operations dashboard showing simulation data",
    problem: "Unravel Viti needed a structured way to manage delivery orders, coordinate drivers and document handovers.",
    developed: "Connected dispatch, merchant and driver applications with digital proof of delivery and reporting.",
    benefit: "Designed to keep each delivery traceable from order to handover.",
  },
  {
    slug: "jad",
    alt: "JAD Travel website homepage",
    problem: "A long-established Suva agency needed its website to reflect its corporate, group, medical and visa services.",
    developed: "The original website, then a revamp with specialist service pages and protected enquiry forms.",
    benefit: "Designed to help customers find the right service and consultant.",
  },
  {
    slug: "unravel-viti",
    image: "/portfolio/unravel-experiences-20260920.jpg",
    alt: "Unravel Viti website page for cultural tours from Suva",
    problem: "A tourism and transport business needed to give customers a clear place to start.",
    developed: "A tourism website with a guided enquiry journey and branded customer acknowledgements.",
    benefit: "Designed to give reservations staff clearer, more complete requests.",
  },
];

const more = [
  { slug: "dfc", summary: "Fare guidance and travel planning tools" },
];

const find = (slug: string) => projects.find((project) => project.slug === slug)!;

export default function ClientWork() {
  return (
    <section className={`wrap ${styles.section}`} id="work" aria-labelledby="work-heading">
      <div className={styles.sectionIntro}>
        <h2 id="work-heading">Selected client work.</h2>
        <p>Fiji businesses, the problems they brought us and what we built.</p>
      </div>
      <div className={styles.work} id="case-studies">
        {featured.map((item) => {
          const project = find(item.slug);
          const [result] = clientSearchVisibility(item.slug);
          return (
            <article key={item.slug} className={styles.project}>
              <div className={styles.projectImage}>
                <Image
                  src={item.image ?? project.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 960px) 320px, 380px"
                />
              </div>
              <div className={styles.projectTitle}>
                <h3>{project.name}</h3>
                <p>{project.category}</p>
              </div>
              <dl>
                <div><dt>The problem</dt><dd>{item.problem}</dd></div>
                <div><dt>What we developed</dt><dd>{item.developed}</dd></div>
                <div><dt>The benefit</dt><dd>
                  {item.benefit}
                  {result && <Link className={styles.searchResult} href={`${result.caseStudy}#${searchVisibilityAnchor}`}>{searchVisibilitySummary(result)}</Link>}
                </dd></div>
              </dl>
              <Link className="text-link" href={project.href}>
                Read the case study <span className="sr-only">for {project.name}</span>→
              </Link>
            </article>
          );
        })}
      </div>
      <div className={styles.moreWork}>
        <h3>More client work</h3>
        <ul role="list">
          {more.map((item) => {
            const project = find(item.slug);
            return (
              <li key={item.slug}>
                <Link href={project.href}>{project.name}</Link>
                <span>{item.summary}</span>
              </li>
            );
          })}
        </ul>
        <Link className="text-link" href="/our-work">View the full portfolio →</Link>
      </div>
    </section>
  );
}
