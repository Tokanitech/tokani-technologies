// Shared public names, status, summaries, and enquiry labels. Keep product readiness explicit.
export const businessProducts = [
  {
    id: "mairez",
    name: "MaiRez",
    category: "Reservations & customer relationships",
    status: "Product concept",
    summary: "Bookings, quotes and customer follow-up.",
    enquiryLabel: "MaiRez — Reservations & CRM"
  },
  {
    id: "mairun",
    name: "MaiRun",
    category: "Passenger transport operations",
    status: "Demonstration stage",
    summary: "Staff transport, dispatch and run evidence.",
    enquiryLabel: "MaiRun — Passenger transport"
  },
  {
    id: "maidelivery",
    name: "MaiDelivery",
    category: "Goods & last-mile fulfilment",
    status: "Existing software · release gated",
    summary: "Goods, parcels and released baggage.",
    enquiryLabel: "MaiDelivery — Delivery & fulfilment"
  },
  {
    id: "maifleet",
    name: "MaiFleet",
    category: "Fleet visibility & asset operations",
    status: "Product concept",
    summary: "Vehicle visibility, trips and mileage.",
    enquiryLabel: "MaiFleet — Fleet management"
  },
  {
    id: "maifinance",
    name: "MaiFinance",
    category: "Invoicing & receipting",
    status: "Exploratory concept",
    summary: "Invoices, receipts and payment records.",
    enquiryLabel: "MaiFinance — Invoicing & receipting"
  }
] as const;
