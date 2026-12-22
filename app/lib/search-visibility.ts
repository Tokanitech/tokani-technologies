// Dated search results that Tokani may show for its client work.
// Every record needs a matching row in docs/seo-evidence-register.md.
// Records that are unverified, unapproved, incomplete or inconsistent are never shown.

export type Achievement = "google-page-1" | "top-3-organic" | "ai-overview";
export type Device = "desktop" | "mobile";

export type SearchVisibilityRecord = {
  evidenceRef: string;
  client: string;
  achievement: Achievement;
  query: string;
  searchEngine: "Google";
  /** One organic position per check. Omit for AI Overview results, which are not rankings. */
  positions?: number[];
  checks: { total: number; qualifying: number };
  location: string;
  devices: Device[];
  verifiedOn: string;
  reviewDue: string;
  verification: "verified" | "unverified";
  publication: "approved" | "draft" | "withdrawn";
  /** Pages the search showed, most frequent first. */
  landingPages: { label: string; url: string; checks: number }[];
  caseStudy: string;
};

/** A result counts as current for this many days after the check. */
export const REVIEW_DAYS = 30;

const corporateTravelManagement = {
  query: "Corporate travel management Fiji",
  searchEngine: "Google",
  checks: { total: 4, qualifying: 4 },
  location: "Suva, Fiji",
  devices: ["desktop", "mobile"],
  verifiedOn: "2026-12-22",
  reviewDue: "2027-01-21",
  verification: "verified",
  publication: "approved",
} satisfies Partial<SearchVisibilityRecord>;

const jadPages = [
  {
    label: "Travel Desk guide to corporate travel requests",
    url: "https://jadtravelfiji.com/travel-desk/corporate-travel-request-fiji",
    checks: 3,
  },
  { label: "Homepage", url: "https://jadtravelfiji.com/", checks: 1 },
];
const macquariePages = [
  { label: "Homepage", url: "https://www.macquarietravelfiji.com/", checks: 4 },
];

export const searchVisibilityRecords: SearchVisibilityRecord[] = [
  {
    ...corporateTravelManagement,
    evidenceRef: "E01",
    client: "jad",
    achievement: "google-page-1",
    positions: [7, 8, 7, 7],
    landingPages: jadPages,
    caseStudy: "/case-studies/jad",
  },
  {
    ...corporateTravelManagement,
    evidenceRef: "E02",
    client: "jad",
    achievement: "ai-overview",
    landingPages: jadPages,
    caseStudy: "/case-studies/jad",
  },
  {
    ...corporateTravelManagement,
    evidenceRef: "E06",
    client: "macquarie",
    achievement: "google-page-1",
    positions: [3, 6, 6, 6],
    landingPages: macquariePages,
    caseStudy: "/case-studies/macquarie",
  },
  {
    ...corporateTravelManagement,
    evidenceRef: "E07",
    client: "macquarie",
    achievement: "ai-overview",
    landingPages: macquariePages,
    caseStudy: "/case-studies/macquarie",
  },
];

const DAY = 86_400_000;
const parseDay = (value: string) => {
  const time = /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  return Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value ? NaN : time;
};
const fijiDay = (now: Date) =>
  parseDay(new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Fiji", year: "numeric", month: "2-digit", day: "2-digit" }).format(now));

export type SearchVisibilityState = "current" | "historical" | "hidden";

/** Decides whether a record may be shown, and whether it is still within its review period. */
export function searchVisibilityState(record: SearchVisibilityRecord, now = new Date()): SearchVisibilityState {
  const verified = parseDay(record.verifiedOn);
  const due = parseDay(record.reviewDue);
  const today = fijiDay(now);
  const { total, qualifying } = record.checks;

  if (record.verification !== "verified" || record.publication !== "approved") return "hidden";
  if (!record.evidenceRef.trim() || !record.query.trim() || !record.landingPages.length || !record.devices.length) return "hidden";
  if (Number.isNaN(verified) || Number.isNaN(due) || due < verified || verified > today) return "hidden";
  // A badge needs the result in every check, not just some of them.
  if (total < 1 || qualifying !== total) return "hidden";
  if (record.achievement !== "ai-overview") {
    const limit = record.achievement === "top-3-organic" ? 3 : 10;
    if (record.positions?.length !== total) return "hidden";
    if (record.positions.some((position) => !Number.isInteger(position) || position < 1 || position > limit)) return "hidden";
  }
  return today <= Math.min(due, verified + REVIEW_DAYS * DAY) ? "current" : "historical";
}

/** Publishable records for a client, in register order. */
export function clientSearchVisibility(client: string, now = new Date(), records = searchVisibilityRecords) {
  return records.filter((record) => record.client === client && searchVisibilityState(record, now) !== "hidden");
}

export const achievementLabels: Record<Achievement, { title: string; detail: string }> = {
  "google-page-1": { title: "Google page 1", detail: "Organic search visibility" },
  "top-3-organic": { title: "Top 3 organic", detail: "Organic search visibility" },
  "ai-overview": { title: "AI search visibility", detail: "Featured in Google AI Overview" },
};

const format = (value: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
export const verifiedMonth = (record: SearchVisibilityRecord) => format(record.verifiedOn, { month: "long", year: "numeric" });
export const verifiedDay = (record: SearchVisibilityRecord) => format(record.verifiedOn, { day: "numeric", month: "long", year: "numeric" });

/** The date line. Results past their review date are labelled as history. */
export const verificationLabel = (record: SearchVisibilityRecord, state: SearchVisibilityState) =>
  state === "historical" ? `Past result, checked ${verifiedMonth(record)}` : `Verified ${verifiedMonth(record)}`;

/** One plain-text sentence, for link labels and short references. */
export function searchVisibilitySummary(record: SearchVisibilityRecord, now = new Date()) {
  const { title, detail } = achievementLabels[record.achievement];
  const name = record.achievement === "ai-overview" ? detail : title;
  const label = verificationLabel(record, searchVisibilityState(record, now));
  return `${name} for “${record.query}”. ${label}`;
}

export const searchVisibilityAnchor = "search-visibility";
