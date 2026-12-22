// Shared public names, summaries, and enquiry labels. `status` is an internal
// readiness record: public pages show features and benefits, not development stages.
export const businessProducts = [
  {
    id: "mairez",
    name: "MaiRez",
    role: "Reservations and CRM",
    problem: "Bookings are spread across messages, emails and notebooks.",
    homeFeatures: "Quotes, reservations, vouchers and customer follow-ups.",
    homeBenefit: "Respond consistently and keep every follow-up visible.",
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
    homeBenefit: "See what is due and what has been paid.",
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
    homeBenefit: "Plan vehicles and drivers with more confidence.",
    category: "Fleet visibility & asset operations",
    status: "Product concept",
    summary: "Vehicle visibility, trips and mileage.",
    enquiryLabel: "MaiFleet — Fleet management"
  }
] as const;
