// The one place for Mai product names, summaries, enquiry labels and readiness.
// `status` is the recorded readiness. Change it only with documented evidence and
// management approval. Every page takes its public wording from `productAvailability`.
export const productAvailability = {
  "Product concept": {
    label: "Planned",
    meaning: "A planned product. It is not available to use yet.",
    featuresHeading: "Planned capabilities",
    benefitHeading: "Intended benefit",
  },
  "Exploratory concept": {
    label: "Being explored",
    meaning: "An idea we are exploring. It is not available to use yet.",
    featuresHeading: "Capabilities being considered",
    benefitHeading: "Intended benefit",
  },
  "Demonstration stage": {
    label: "Demonstration stage",
    meaning: "Built for demonstration. It is not released for everyday use yet.",
    featuresHeading: "Designed to support",
    benefitHeading: "Intended benefit",
  },
  "Existing software · release gated": {
    label: "Existing solution — enquire about availability",
    meaning: "Existing software. We confirm availability for each business before anything is agreed.",
    featuresHeading: "Key features",
    benefitHeading: "Business benefit",
  },
  "Under development · release gated": {
    label: "In development",
    meaning: "Still being built. What you can use will depend on the products released at the time.",
    featuresHeading: "Planned capabilities",
    benefitHeading: "Intended benefit",
  },
} as const;

export type ProductStatus = keyof typeof productAvailability;

export const businessProducts = [
  {
    id: "mairez",
    name: "MaiRez",
    role: "Reservations and CRM",
    problem: "Bookings are spread across messages, emails and notebooks.",
    homeFeatures: "Quotes, reservations, vouchers and customer follow-ups.",
    homeBenefit: "Designed to help you respond consistently and keep every follow-up visible.",
    category: "Reservations & customer relationships",
    status: "Product concept",
    summary: "Bookings, quotes and customer follow-up.",
    enquiryLabel: "MaiRez — Reservations & CRM"
  },
  {
    id: "maifinance",
    name: "MaiFinance",
    role: "Quotes, invoices and receipts",
    problem: "It is hard to see who has paid and who still owes.",
    homeFeatures: "Quotations, invoices, receipts, deposits and balances.",
    homeBenefit: "Designed to show what is due and what has been paid.",
    category: "Quotes, invoicing & receipting",
    status: "Exploratory concept",
    summary: "Quotations, invoices, receipts and balances.",
    enquiryLabel: "MaiFinance — Quotes, invoices & receipts"
  },
  {
    id: "mairun",
    name: "MaiRun",
    role: "Passenger and staff transport",
    problem: "Staff runs are arranged by phone and hard to account for.",
    homeFeatures: "Rosters, routes, run sheets and driver assignments.",
    homeBenefit: "Designed to account clearly for each journey and its mileage.",
    category: "Passenger transport operations",
    status: "Demonstration stage",
    summary: "Staff transport, dispatch and run evidence.",
    enquiryLabel: "MaiRun — Passenger transport"
  },
  {
    id: "maidelivery",
    name: "MaiDelivery",
    role: "Delivery and fulfilment",
    problem: "Orders arrive from everywhere and handovers get disputed.",
    homeFeatures: "Order intake, dispatch and digital proof of delivery.",
    homeBenefit: "Keep orders organised and handovers easy to verify.",
    category: "Goods & last-mile fulfilment",
    status: "Existing software · release gated",
    summary: "Goods, parcels and released baggage.",
    enquiryLabel: "MaiDelivery — Delivery & fulfilment"
  },
  {
    id: "maifleet",
    name: "MaiFleet",
    role: "Fleet management",
    problem: "You are not sure where vehicles are or how they are used.",
    homeFeatures: "Vehicle and driver registers, location and mileage reports.",
    homeBenefit: "Designed to help you plan vehicles and drivers with more confidence.",
    category: "Fleet visibility & asset operations",
    status: "Product concept",
    summary: "Vehicle visibility, trips and mileage.",
    enquiryLabel: "MaiFleet — Fleet management"
  }
] as const satisfies readonly { status: ProductStatus; [key: string]: string }[];

/** The shared customer portal for the Mai family. It is not a separate purchase. */
export const maiHq = {
  id: "maihq",
  name: "MaiHQ",
  status: "Under development · release gated",
} as const satisfies { status: ProductStatus; [key: string]: string };

export type MaiId = (typeof businessProducts)[number]["id"] | typeof maiHq.id;

export function getMaiProduct(id: MaiId) {
  const product = [...businessProducts, maiHq].find((item) => item.id === id)!;
  return { name: product.name, ...productAvailability[product.status] };
}
