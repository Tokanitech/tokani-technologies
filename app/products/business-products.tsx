import { TokaniIcon, productIcons } from "../components/tokani-icon";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { LockKeyIcon } from "@phosphor-icons/react/dist/ssr/LockKey";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/ssr/FlowArrow";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import Link from "next/link";
import styles from "./business-products.module.css";

import AvailabilityLabel from "../components/availability-label";
import { businessProducts, getMaiProduct } from "../lib/product-catalogue";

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
    note: "Designed for bookings managed by your staff. Online self-service and payments are not included.",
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
    note: "Focused on staff transport and contracted passenger journeys.",
  },
  maidelivery: {
    audience: "Courier and delivery companies, and businesses with delivery operations",
    purpose: "Coordinate goods, parcels and released airline or hotel baggage from intake to handover.",
    features: [
      "Structured order intake from online stores, phone calls, email, social media, messaging apps and in-store sales",
      "Grouped rural dispatch, driver assignment and pickup checks",
      "Offline driver mode for routes beyond mobile coverage",
      "Digital proof of delivery, photos, signatures, exceptions and returns",
      "Merchant-scoped order visibility, notifications, reports and statements",
    ],
    benefit: "Keep work organised across sales channels and make handovers and reconciliation easier to verify.",
    note: "An e-commerce website is not required. Direct integration with third-party sales channels is not implied; airline baggage release and custody remain externally agreed.",
  },
  maifleet: {
    audience: "Transport, distribution, construction and field-service businesses",
    purpose: "Give authorised teams a clearer view of vehicles, drivers and fleet utilisation.",
    features: [
      "Vehicle and driver registers, availability and assignment oversight",
      "GPS last-known location and journey history with freshness indicators",
      "Mileage and utilisation reporting",
      "Optional supported tracking devices and odometer data",
      "Role-based visibility, privacy controls and operational history",
    ],
    benefit: "Plan resources more confidently and investigate discrepancies without treating raw GPS as billing evidence.",
    note: "Location and odometer data depend on the vehicle, the tracking device and mobile coverage.",
  },
  maifinance: {
    audience: "Tourism operators, travel agents and other service businesses",
    purpose: "Quote, invoice and record payments in one clear process.",
    features: [
      "Quotations, customer invoices and branded receipts",
      "Deposits, partial payments, balances and payment references",
      "Credit notes and invoice adjustments with a clear history",
      "Booking and service references for easier reconciliation",
      "Outstanding balances, statements and reporting exports",
    ],
    benefit: "Make amounts due and payments easier to follow without adopting a full accounting system.",
    note: "MaiFinance keeps billing records. It is not a full accounting or tax system, and it does not hold or move money.",
  },
} as const;

const products = businessProducts.map(product => ({ ...product, ...productDetails[product.id], availability: getMaiProduct(product.id) }));

export default function BusinessProducts() {
  return (
    <section className={styles.portfolio} id="business-products" aria-labelledby="business-products-heading">
      <div className={styles.intro}>
        <div>
          <h2 id="business-products-heading">Software for the way your business operates.</h2>
          <p>Start with the problem you want to fix. Each Mai product is designed around one part of the working day: bookings, billing, transport, deliveries or vehicles.</p>
        </div>
        <div className={styles.availability}>
          <strong>Start with the product you need.</strong>
          <p>Each is designed to be licensed on its own. Add another when your operation needs it. The label under each name shows how far along it is.</p>
        </div>
      </div>
      <nav className={styles.jump} aria-label="Explore business products">
        {products.map(product => <a key={product.id} href={`#${product.id}`}><TokaniIcon icon={productIcons[product.id]} size={20} />{product.name}</a>)}
      </nav>
      <div className={styles.grid}>
        {products.map((product, index) => (
          <article key={product.id} id={product.id} className={`${styles.card} ${index === products.length - 1 ? styles.wide : ""}`} aria-labelledby={`${product.id}-heading`}>
            {product.id === "maidelivery" && <span id="logistics-fulfilment" className={styles.legacyAnchor} aria-hidden="true" />}
            {product.id === "mairun" && <span id="travelops" className={styles.legacyAnchor} aria-hidden="true" />}
            <header className={styles.cardHeader}>
              <TokaniIcon icon={productIcons[product.id]} variant="large" tone="blue" />
              <p className={styles.category}>{product.category}</p>
              <h3 id={`${product.id}-heading`}>{product.name}</h3>
              <p className={styles.maker}>by Tokani Technologies</p>
              <p className={styles.readiness}><AvailabilityLabel product={product.id} /><span>{product.availability.meaning}</span></p>
            </header>
            <p className={styles.problem}>{product.problem}</p>
            <p className={styles.purpose}>{product.purpose}</p>
            <p className={styles.audience}><strong>For:</strong> {product.audience}</p>
            <div className={styles.features}>
              <h4>{product.availability.featuresHeading}</h4>
              <ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <div className={styles.benefit}>
              <h4>{product.availability.benefitHeading}</h4>
              <p>{product.benefit}</p>
            </div>
            <p className={styles.note}>{product.note}</p>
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
          <h3>MaiHQ is designed to bring your Mai products together.</h3>
          <p className={styles.readiness}><AvailabilityLabel product="maihq" /><span>{getMaiProduct("maihq").meaning}</span></p>
          <p>MaiHQ is the shared home designed for the Mai family. It is designed to come with any Mai product you use, not as a separate purchase, and each product is designed to work without the others.</p>
        </div>
        <dl>
          <div><dt><TokaniIcon icon={LockKeyIcon} />Single sign-in</dt><dd>Designed to give each person one sign-in for the products you use, with role-based permissions.</dd></div>
          <div><dt><TokaniIcon icon={FlowArrowIcon} />Connected work</dt><dd>Designed to link bookings with dispatch, fleet visibility and billing when you use the relevant products.</dd></div>
          <div><dt><TokaniIcon icon={ChartBarIcon} />Dashboards and reports</dt><dd>Designed to show what is happening across the products you use, and what needs attention, in one set of reports.</dd></div>
          <div><dt><TokaniIcon icon={UsersIcon} />Accounts and subscriptions</dt><dd>Designed to manage your people, what each person can use, and the subscription for each product in one place.</dd></div>
        </dl>
        <p className={styles.sharedNote}>Tell us how you work and we will confirm availability, integrations and fit for your operation.</p>
        <Link className="button" href="/contact">Discuss your operational needs ↗</Link>
      </div>
    </section>
  );
}
