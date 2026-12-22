import Link from "next/link";
import { industryPathways, tourismAudiences, tourismPath } from "../lib/industries";
import styles from "./home-industries.module.css";

export default function HomeIndustries() {
  return (
    <section className={`wrap ${styles.section}`} id="industries" aria-labelledby="industries-heading">
      <div className={styles.tourism}>
        <h2 id="industries-heading">Run a tourism or travel business?</h2>
        <p>
          We help Fiji operators get found, answer enquiries properly and keep each booking organised. Start with one step and add the next when you are ready.
        </p>
        <Link className={`button ${styles.light}`} href={tourismPath}>See how we help tourism businesses</Link>
        <ul role="list" aria-label="Tourism businesses we help">
          {tourismAudiences.map((audience) => <li key={audience.name}>{audience.name}</li>)}
        </ul>
      </div>
      <div className={styles.others}>
        <h3>Working in another industry?</h3>
        <ul role="list">
          {industryPathways.map((pathway) => (
            <li key={pathway.id}>
              <Link href={`/industries#${pathway.id}`}>{pathway.name}</Link>
              <span>{pathway.short}</span>
            </li>
          ))}
        </ul>
        <Link className="text-link" href="/industries">See all industries →</Link>
      </div>
    </section>
  );
}
