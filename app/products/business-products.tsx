import { TokaniIcon, productIcons } from "../components/tokani-icon";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { LockKeyIcon } from "@phosphor-icons/react/dist/ssr/LockKey";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/ssr/FlowArrow";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/ssr/DeviceMobile";
import Link from "next/link";
import styles from "./business-products.module.css";

import { businessProducts } from "../lib/product-catalogue";

const productDetails = {
  mairez: {
    audience: "Tour operators, transfer providers and travel businesses",
    purpose: "Turn enquiries into organised bookings and keep track of customer relationships.",
    features: [
      "Quotes, reservations, confirmations and vouchers",
      "Private and shared transfers, routes, rates and availability",
      "Customer and agent contact records, enquiries and follow-ups",
      "Passenger, luggage and flight details, amendments and cancellations",
      "Booking history and operational exports",
    ],
    benefit: "Respond consistently, reduce duplicate booking records and keep customer follow-ups visible.",
    boundary: "Planned mini-CRM and booking scope; online self-service and payments would follow validation.",
  },
  mairun: {
    audience: "Staff transport contractors and passenger transport operators",
    purpose: "Plan recurring passenger movements and account for the work actually completed.",
    features: [
      "Corporate accounts, staff rosters and authorised drop-off points",
      "Routes, schedules, passenger capacity and run sheets",
      "Driver and vehicle assignments, passenger outcomes and exceptions",
      "Start/end odometer entries and management mileage approval",
      "Run completion evidence and client reporting",
    ],
    benefit: "Improve accountability for contracted journeys, exceptions and chargeable mileage.",
    boundary: "Core staff transport workflows have been demonstrated with synthetic data; tourism dispatch and commercial release remain subject to validation.",
  },
  maidelivery: {
    audience: "Courier and delivery companies, and businesses with delivery operations",
    purpose: "Coordinate goods, parcels and released airline or hotel baggage from intake to handover.",
    features: [
      "Structured order intake from online stores, phone calls, email, social media, messaging apps and in-store sales",
      "Grouped rural dispatch, driver assignment and pickup checks",
      "Offline driver mode tested in a separate simulator",
      "Digital proof of delivery, photos, signatures, exceptions and returns",
      "Merchant-scoped order visibility, notifications, reports and statements",
    ],
    benefit: "Keep work organised across sales channels and make handovers and reconciliation easier to verify.",
    boundary: "An e-commerce website is not required. Direct integration with third-party sales channels is not implied; airline baggage release and custody remain externally agreed.",
  },
  maifleet: {
    audience: "Transport, distribution, construction and field-service businesses",
    purpose: "Give authorised teams a clearer view of vehicles, drivers and fleet utilisation.",
    features: [
      "Vehicle and driver registers, availability and assignment oversight",
      "GPS last-known location and journey history with freshness indicators",
      "Mileage and utilisation reporting, subject to data quality",
      "Optional supported tracking devices and odometer data",
      "Role-based visibility, privacy controls and operational history",
    ],
    benefit: "Plan resources more confidently and investigate discrepancies without treating raw GPS as billing evidence.",
    boundary: "Telemetry, device compatibility and actual odometer readings require validation. Fuel monitoring is a later option where supported.",
  },
  maifinance: {
    audience: "Tourism operators, travel agents and other service businesses",
    purpose: "Make everyday customer billing and payment records simpler.",
    features: [
      "Customer invoices and branded receipts",
      "Deposits, partial payments, balances and payment references",
      "Credit notes and invoice adjustments with a clear history",
      "Booking and service references for easier reconciliation",
      "Outstanding balances, statements and reporting exports",
    ],
    benefit: "Make amounts due and payments easier to follow without adopting a full accounting system.",
    boundary: "Proposed standalone product; finance workflows, tax treatment, accounting integrations and launch scope are not yet confirmed.",
  },
} as const;

const products = businessProducts.map(product => ({ ...product, ...productDetails[product.id] }));

export default function BusinessProducts() {
  return (
    <section className={styles.portfolio} id="business-products" aria-labelledby="business-products-heading">
      <div className={styles.intro}>
        <div>
          <h2 id="business-products-heading">Software for the way your business operates.</h2>
          <p>Our direction is a family of independent products for reservations, transport, delivery, fleet operations and everyday billing.</p>
        </div>
        <div className={styles.availability}>
          <strong>Start with the product you need.</strong>
          <p>Each is designed for its own core workflow. Combining products and a shared sign-in are planned capabilities, subject to integration and release verification.</p>
        </div>
      </div>
      <nav className={styles.jump} aria-label="Explore business products">
        {products.map(product => <a key={product.id} href={`#${product.id}`}><TokaniIcon icon={productIcons[product.id]} size={20} />{product.name}</a>)}
      </nav>
      <div className={styles.grid}>
        {products.map(product => (
          <article key={product.id} id={product.id} className={`${styles.card} ${product.id === "maifinance" ? styles.concept : ""}`} aria-labelledby={`${product.id}-heading`}>
            {product.id === "maidelivery" && <span id="logistics-fulfilment" className={styles.legacyAnchor} aria-hidden="true" />}
            {product.id === "mairun" && <span id="travelops" className={styles.legacyAnchor} aria-hidden="true" />}
            <header className={styles.cardHeader}>
              <TokaniIcon icon={productIcons[product.id]} variant="large" tone={product.id === "maifinance" ? "brown" : "blue"} />
              <p className={styles.category}>{product.category}</p>
              <h3 id={`${product.id}-heading`}>{product.name}</h3>
              <span className={styles.status}>{product.status}</span>
            </header>
            <p className={styles.purpose}>{product.purpose}</p>
            <p className={styles.audience}><strong>For:</strong> {product.audience}</p>
            <div className={styles.features}>
              <h4>Key features &amp; planned scope</h4>
              <ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <div className={styles.benefit}>
              <h4>Business benefit</h4>
              <p>{product.benefit}</p>
            </div>
            <p className={styles.boundary}>{product.boundary}</p>
            {product.id === "maidelivery" && (
              <div className={styles.links}>
                <Link className="text-link" href="/products/logistics-fulfilment">Explore MaiDelivery features ↗</Link>
                <Link className="text-link" href="/products/logistics-fulfilment#simulator">Ask about a guided walkthrough</Link>
              </div>
            )}
          </article>
        ))}
      </div>
      <div className={styles.shared}>
        <div>
          <TokaniIcon icon={SquaresFourIcon} variant="large" tone="light" />
          <h3>Independent products. Connected when it makes sense.</h3>
          <p>Our planned shared platform lets an operator select the products relevant to their business, without needing to purchase other products for core workflows.</p>
        </div>
        <dl>
          <div><dt><TokaniIcon icon={LockKeyIcon} />Single sign-in</dt><dd>Planned access to activated products through one identity, with role-based permissions.</dd></div>
          <div><dt><TokaniIcon icon={FlowArrowIcon} />Connected workflows</dt><dd>Potential booking-to-dispatch, fleet visibility and billing links when the relevant products are licensed and integration is verified.</dd></div>
          <div><dt><TokaniIcon icon={DeviceMobileIcon} />Practical by design</dt><dd>Mobile-friendly workflows, scoped access and staged validation for Fiji and Pacific operating conditions.</dd></div>
        </dl>
        <p className={styles.sharedNote}>These are product directions, not a claim that all modules, integrations or subscriptions are currently available.</p>
        <Link className="button" href="/contact">Discuss your operational needs ↗</Link>
      </div>
    </section>
  );
}
