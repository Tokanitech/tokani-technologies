import { TokaniIcon, productIcons } from "./tokani-icon";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { CalculatorIcon } from "@phosphor-icons/react/dist/ssr/Calculator";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import Link from "next/link";
import { businessProducts } from "../lib/product-catalogue";
import AvailabilityLabel from "./availability-label";
import home from "../home.module.css";
import styles from "./home-product-highlight.module.css";

export default function HomeProductHighlight() {
  return (
    <section className={styles.band} id="platforms" aria-labelledby="home-products-heading">
      <div className="wrap">
        <div className={home.sectionIntro}>
          <h2 id="home-products-heading">Mai by Tokani Technologies: software for everyday operations.</h2>
          <p>Each product is designed around one everyday problem and to be licensed on its own. Start with the one your business needs. The label on each one shows how far along it is.</p>
        </div>
        <div className={styles.family}>
          <ul className={styles.grid} role="list">
            {businessProducts.map((product) => (
              <li key={product.id}>
                <Link href={`/products#${product.id}`} className={styles.product}>
                  <TokaniIcon icon={productIcons[product.id]} variant="tile" tone="blue" />
                  <h3>{product.name}</h3>
                  <p className={styles.availability}><AvailabilityLabel product={product.id} /></p>
                  <p className={styles.role}>{product.role}</p>
                  <p className={styles.problem}>{product.problem}</p>
                  <p>{product.homeFeatures}</p>
                  <p className={styles.benefit}>{product.homeBenefit}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.hq}>
            <TokaniIcon icon={SquaresFourIcon} variant="tile" tone="light" />
            <div>
              <h3>MaiHQ</h3>
              <p><AvailabilityLabel product="maihq" /></p>
              <p>The command centre designed for the Mai family: management, dashboards and reporting in one place, so you can see the whole operation and decide what needs attention. It is designed to come with any Mai product you use, not as a separate purchase.</p>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <Link className="button" href="/products#business-products">Explore business products</Link>
          <p className={styles.fit}><Link href="/contact">Ask us about availability and fit</Link></p>
          <p className={styles.publicTools}>
            <strong>Public tools:</strong>
            <Link id="education-case" href="/products#careers"><TokaniIcon icon={GraduationCapIcon} tone="blue" />Tokani Careers</Link>
            <Link href="/products#quote-my-job"><TokaniIcon icon={CalculatorIcon} tone="blue" />Quote My Job</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
