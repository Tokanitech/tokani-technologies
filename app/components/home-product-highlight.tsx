import Link from "next/link";
import { businessProducts } from "../lib/product-catalogue";
import styles from "./home-product-highlight.module.css";

export default function HomeProductHighlight() {
  return (
    <section className={`wrap ${styles.section}`} id="platforms" aria-labelledby="home-products-heading">
      <h2 id="home-products-heading">Software for your everyday operations.</h2>
      <p className={styles.intro}>Independent Tokani products for booking, transport, delivery, fleet and billing. Explore what each is designed to do.</p>
      <div className={styles.grid}>
        {businessProducts.map(product => (
          <Link key={product.id} href={`/products#${product.id}`} className={`${styles.product} ${product.id === "maifinance" ? styles.concept : ""}`}>
            <h3>{product.name}</h3>
            <p>{product.summary}</p>
            <span>{product.status}</span>
          </Link>
        ))}
      </div>
      <p className={styles.note}>Product availability varies. Shared sign-in and connected workflows are planned.</p>
      <div className={styles.actions}>
        <Link className="text-link" href="/products#business-products">Explore business products →</Link>
        <Link className="text-link" href="/contact">Discuss your needs →</Link>
      </div>
      <div className={styles.publicTools}>
        <strong>Public tools</strong>
        <div className={styles.publicLinks}>
          <Link id="education-case" href="/products#careers">Tokani Careers →</Link>
          <Link href="/products#quote-my-job">Quote My Job →</Link>
        </div>
      </div>
    </section>
  );
}
