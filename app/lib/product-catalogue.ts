// Shared public names, status, summaries, and enquiry labels. Keep product readiness explicit.
export const businessProducts = [
  {
    id: "mairez",
    name: "MaiRez",
    role: "Reservations and CRM",
    category: "Reservations & customer relationships",
    status: "Product concept",
    summary: "Bookings, quotes and customer follow-up.",
    enquiryLabel: "MaiRez — Reservations & CRM"
  },
  {
    id: "mairun",
    name: "MaiRun",
    role: "Passenger and staff transport",
    category: "Passenger transport operations",
    status: "Demonstration stage",
    summary: "Staff transport, dispatch and run evidence.",
    enquiryLabel: "MaiRun — Passenger transport"
  },
  {
    id: "maidelivery",
    name: "MaiDelivery",
    role: "Delivery and fulfilment",
    category: "Goods & last-mile fulfilment",
    status: "Existing software · release gated",
    summary: "Goods, parcels and released baggage.",
    enquiryLabel: "MaiDelivery — Delivery & fulfilment"
  },
  {
    id: "maifleet",
    name: "MaiFleet",
    role: "Fleet management",
    category: "Fleet visibility & asset operations",
    status: "Product concept",
    summary: "Vehicle visibility, trips and mileage.",
    enquiryLabel: "MaiFleet — Fleet management"
  },
  {
    id: "maifinance",
    name: "MaiFinance",
    role: "Invoicing and receipting",
    category: "Invoicing & receipting",
    status: "Exploratory concept",
    summary: "Invoices, receipts and payment records.",
    enquiryLabel: "MaiFinance — Invoicing & receipting"
  }
] as const;
