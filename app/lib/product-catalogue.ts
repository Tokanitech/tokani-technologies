// Shared public names, summaries, and enquiry labels. `status` is an internal
// readiness record: public pages show features and benefits, not development stages.
export const businessProducts = [
  {
    id: "mairez",
    name: "MaiRez",
    role: "Reservations and CRM",
    homeFeatures: "Quotes, reservations, vouchers and customer follow-ups.",
    homeBenefit: "Respond consistently and keep every follow-up visible.",
    category: "Reservations & customer relationships",
    status: "Product concept",
    summary: "Bookings, quotes and customer follow-up.",
    enquiryLabel: "MaiRez — Reservations & CRM"
  },
  {
    id: "mairun",
    name: "MaiRun",
    role: "Passenger and staff transport",
    homeFeatures: "Rosters, routes, run sheets and driver assignments.",
    homeBenefit: "Account clearly for each journey and its mileage.",
    category: "Passenger transport operations",
    status: "Demonstration stage",
    summary: "Staff transport, dispatch and run evidence.",
    enquiryLabel: "MaiRun — Passenger transport"
  },
  {
    id: "maidelivery",
    name: "MaiDelivery",
    role: "Delivery and fulfilment",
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
    homeFeatures: "Vehicle and driver registers, location and mileage reports.",
    homeBenefit: "Plan vehicles and drivers with more confidence.",
    category: "Fleet visibility & asset operations",
    status: "Product concept",
    summary: "Vehicle visibility, trips and mileage.",
    enquiryLabel: "MaiFleet — Fleet management"
  },
  {
    id: "maifinance",
    name: "MaiFinance",
    role: "Invoicing and receipting",
    homeFeatures: "Invoices, receipts, deposits and outstanding balances.",
    homeBenefit: "See what is due and what has been paid.",
    category: "Invoicing & receipting",
    status: "Exploratory concept",
    summary: "Invoices, receipts and payment records.",
    enquiryLabel: "MaiFinance — Invoicing & receipting"
  }
] as const;
