import { TokaniIcon, productIcons } from "./tokani-icon";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { CalculatorIcon } from "@phosphor-icons/react/dist/ssr/Calculator";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import Link from "next/link";
import { businessProducts } from "../lib/product-catalogue";
import home from "../home.module.css";
import styles from "./home-product-highlight.module.css";

export default function HomeProductHighlight() {
  return (
    <section className={styles.band} id="platforms" aria-labelledby="home-products-heading">
      <div className="wrap">
        <div className={home.sectionIntro}>
          <h2 id="home-products-heading">Mai: software for everyday operations.</h2>
          <p>A family of independent Tokani products, each designed for one part of the working day. Availability varies, so every product shows its current stage.</p>
        </div>
        <div className={styles.family}>
          <ul className={styles.grid} role="list">
            {businessProducts.map((product) => (
              <li key={product.id}>
                <Link href={`/products#${product.id}`} className={styles.product}>
                  <TokaniIcon icon={productIcons[product.id]} variant="tile" tone={product.id === "maifinance" ? "brown" : "blue"} />
                  <h3>{product.name}</h3>
                  <p>{product.role}</p>
                  <span>{product.status}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.hq}>
            <TokaniIcon icon={SquaresFourIcon} variant="tile" tone="light" />
            <div>
              <h3>MaiHQ <span>Planned</span></h3>
              <p>The planned command centre for the Mai family, bringing management and reporting together. Shared sign-in and connected workflows are planned, not yet available.</p>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <Link className="button" href="/products#business-products">Explore business products</Link>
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
