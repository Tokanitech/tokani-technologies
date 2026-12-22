import type { MaiId } from "./product-catalogue";

// Industry pathways. One data shape serves the home page, the industries page and any
// future industry page, so a new industry needs content rather than new components.
// Describe how Tokani can help. Do not state that a Mai product is on sale, promise
// bookings or rankings, or describe Tokani as handling customer money.

export type Delivery = "project" | "mai" | "partner";

export const deliveryLabels: Record<Delivery, string> = {
  project: "Tokani website or CRM project",
  mai: "Mai software. Ask us about availability and fit",
  partner: "Integration with an authorised provider, scoped separately",
};

export type JourneyStep = { title: string; copy: string; delivery: Delivery; product?: MaiId };
export type Audience = { name: string; problem: string; start: string };
export type Pathway = {
  id: string;
  name: string;
  short: string;
  audience: string;
  problems: readonly string[];
  help: string;
  links: readonly { label: string; href: string; product?: MaiId }[];
  proof?: { text: string; label: string; href: string };
};

export const tourismPath = "/industries/tourism-travel";

export const tourismAudiences: readonly Audience[] = [
  {
    name: "Tour and activity operators",
    problem: "Guests ask about dates, pickups and group sizes in separate messages.",
    start: "Clear tour pages and an enquiry that asks for those details once.",
  },
  {
    name: "Transfer operators",
    problem: "A price depends on the route, the flight, the group and the luggage.",
    start: "A transfer enquiry that collects the trip details before you quote.",
  },
  {
    name: "Travel agencies",
    problem: "Consultants spend the first call working out what the customer needs.",
    start: "Service pages that lead each customer to the right consultant.",
  },
  {
    name: "Independent guides",
    problem: "Your knowledge is known by word of mouth, but hard to find online.",
    start: "A small website that explains your tours and how to reach you.",
  },
  {
    name: "Homestays and small accommodation",
    problem: "Room questions arrive on several channels and are easy to miss.",
    start: "A page guests can trust, with one place to ask about a stay.",
  },
  {
    name: "Village and community tourism",
    problem: "Visitors need to understand the experience and how to visit respectfully.",
    start: "Your story and visitor guidance, written and approved with your community.",
  },
];

export const tourismJourney: readonly JourneyStep[] = [
  {
    title: "Be found online",
    copy: "Pages that explain your tours, rooms or transfers in plain language, built so search engines can understand them.",
    delivery: "project",
  },
  {
    title: "Receive useful enquiries",
    copy: "Guests answer a few relevant questions, so your first reply can move the booking forward.",
    delivery: "project",
  },
  {
    title: "Keep customer details together",
    copy: "One record for each customer, with their request, your notes and the next follow-up.",
    delivery: "project",
  },
  {
    title: "Prepare quotations",
    copy: "Turn the enquiry into a clear quote without typing the same details again.",
    delivery: "mai",
    product: "mairez",
  },
  {
    title: "Manage reservations",
    copy: "Keep dates, passengers, pickups and changes in one place your team can check.",
    delivery: "mai",
    product: "mairez",
  },
  {
    title: "Issue invoices and receipts",
    copy: "Record deposits and balances against the booking they belong to.",
    delivery: "mai",
    product: "maifinance",
  },
  {
    title: "Take payment through an approved provider",
    copy: "We can look at connecting a payment provider that suits your business. The provider processes the payment. Tokani does not hold your customers’ money.",
    delivery: "partner",
  },
  {
    title: "Understand how the business is doing",
    copy: "See where enquiries come from, what is confirmed and what still needs attention.",
    delivery: "mai",
    product: "maihq",
  },
];

export const industryPathways: readonly Pathway[] = [
  {
    id: "transport-logistics",
    name: "Transport and logistics",
    short: "Staff transport, deliveries and vehicles",
    audience: "Passenger and staff transport contractors, couriers, distributors and fleet owners.",
    problems: [
      "Runs and deliveries are organised through calls and messages",
      "Proof of what was completed is hard to find later",
      "Mileage and vehicle records do not match",
    ],
    help: "We start with one working process, such as a daily run or a delivery round, and build around how your dispatchers and drivers already work.",
    links: [
      { label: "MaiRun for passenger transport", href: "/products#mairun", product: "mairun" },
      { label: "MaiDelivery for deliveries", href: "/products#maidelivery", product: "maidelivery" },
      { label: "MaiFleet for vehicles", href: "/products#maifleet", product: "maifleet" },
    ],
    proof: {
      text: "We built Unravel Viti’s delivery system, with dispatch, merchant and driver applications.",
      label: "Read the Tala Leka case study",
      href: "/case-studies/tala-leka",
    },
  },
  {
    id: "small-business",
    name: "Small businesses and professional services",
    short: "Shops, trades and consultants",
    audience: "Retailers, tradespeople, consultants and other service businesses.",
    problems: [
      "Customers cannot find clear information about what you offer",
      "Enquiries arrive in several inboxes and some go unanswered",
      "Follow-up depends on someone remembering",
    ],
    help: "A website and business email are a common first step. When enquiries grow, a CRM keeps customers and follow-up in one place.",
    links: [
      { label: "Yavu for a website", href: "/services/website-development" },
      { label: "Tubu for customer follow-up", href: "/services/crm-workflows" },
    ],
    proof: {
      text: "Quote My Job is our public tool that helps builders and tradespeople work out a price.",
      label: "See Quote My Job",
      href: "/products#quote-my-job",
    },
  },
  {
    id: "education",
    name: "Education and organisations",
    short: "Schools, institutions and community groups",
    audience: "Schools, training providers, associations and community organisations.",
    problems: [
      "Programme and service information is hard for people to work through",
      "The same questions are answered again and again",
      "Requests and approvals are tracked by hand",
    ],
    help: "We help people find the right information for themselves, and give staff a simpler way to handle what still needs a person.",
    links: [
      { label: "Yavu for a website", href: "/services/website-development" },
      { label: "Qaqa for a custom tool or portal", href: "/services/custom-systems" },
    ],
    proof: {
      text: "Tokani Careers is our free tool for exploring subjects, careers and study pathways in Fiji.",
      label: "See Tokani Careers",
      href: "/products#careers",
    },
  },
  {
    id: "enterprise",
    name: "Custom enterprise requirements",
    short: "Connected systems and reporting",
    audience: "Established organisations with several teams, systems or approval steps.",
    problems: [
      "Teams enter the same information into different systems",
      "Managers wait for reports that are put together by hand",
      "Standard software does not fit an important process",
    ],
    help: "We define the process, the users and the access rules first, then agree a first phase that is small enough to prove and useful enough to keep.",
    links: [
      { label: "Qaqa for custom systems", href: "/services/custom-systems" },
      { label: "How we test and release", href: "/engineering-assurance" },
    ],
  },
];
