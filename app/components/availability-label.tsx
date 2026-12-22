import { getMaiProduct, type MaiId } from "../lib/product-catalogue";
import styles from "./availability-label.module.css";

/** How far along a Mai product is, in words. The text always comes from the product catalogue. */
export default function AvailabilityLabel({ product }: { product: MaiId }) {
  return (
    <span className={styles.label} data-availability={product}>
      <span className="sr-only">Availability: </span>
      {getMaiProduct(product).label}
    </span>
  );
}
