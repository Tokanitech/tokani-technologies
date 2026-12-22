// The written account that sits around the recorded results. It describes delivered work only.
// Search results are observations, so nothing here says one change caused a ranking.
export type SearchVisibilityStory = {
  title: string;
  intro: string[];
  before: { heading: string; paragraphs?: string[]; items?: [string, string][] }[];
  after: { heading: string; paragraphs?: string[]; items?: [string, string][] }[];
};

export const searchVisibilityStories: Record<string, SearchVisibilityStory> = {
  jad: {
    title: "From website redevelopment to search visibility",
    intro: [
      "An effective website should do more than present a business professionally. It should help the right customers find the business when they need its services.",
      "Tokani worked with JAD Travel on clearer service pages, a search-friendly site structure, original travel guides and simpler ways to enquire.",
    ],
    before: [
      {
        heading: "The business challenge",
        paragraphs: [
          "JAD is an established Suva agency that looks after organisations, groups and travellers with specialist needs. A new customer may start by searching for a service, not for an agency’s name.",
          "On those searches, a local agency shares the page with other travel agencies, business directories, social media pages and international travel companies.",
        ],
      },
      {
        heading: "Our approach",
        items: [
          ["Start with the business", "We looked at how JAD works and which services matter most to the customers it wants to reach."],
          ["Organise around customer needs", "Corporate, group, medical and visa travel each have a clear place on the site, with the consultants who handle them."],
          ["Share what the team knows", "The Travel Desk answers practical questions that travel organisers in Fiji have to work through."],
          ["Make the next step obvious", "Each service leads to an enquiry that asks for the details the team needs."],
        ],
      },
      {
        heading: "What we delivered for search",
        items: [
          ["Pages for each core service", "Corporate, group, medical and visa travel, each with its own title and description for search results."],
          ["Four original travel guides", "Travel requests, group planning, group airfares and multi-island business travel."],
          ["Clear signals for search engines", "A sitemap, preferred page addresses and structured details about the business, its location and its hours."],
          ["Direct enquiry pages", "Service-specific enquiry pages that JAD can also share as links."],
        ],
      },
    ],
    after: [
      {
        heading: "What this means for JAD",
        paragraphs: [
          "People looking for corporate travel management in Fiji can come across JAD without already knowing its name. In three of the four checks, the page Google listed was a Travel Desk guide, so a searcher can land straight on practical advice from the agency.",
          "From there, they can see what JAD handles, who does the work and how to enquire. We have not measured the effect on bookings or revenue.",
        ],
      },
      {
        heading: "Where the work can go next",
        paragraphs: [
          "Search visibility is ongoing work. The next opportunities are local Suva searches, visa assistance, medical travel and further corporate travel guides, with regular checks to see what changes.",
        ],
      },
    ],
  },
  macquarie: {
    title: "Visible in searches for corporate travel management",
    intro: [
      "Corporate travel is central to Macquarie Travelworld’s website, from the homepage message to a dedicated service page. We checked how the site appears when someone searches for that service without naming the agency.",
    ],
    before: [],
    after: [
      {
        heading: "What this means for Macquarie",
        paragraphs: [
          "Organisations comparing corporate travel options in Fiji can come across Macquarie without already knowing its name. The homepage then leads them to corporate, visa, group and medical travel services. We have not measured the effect on bookings or revenue.",
        ],
      },
      {
        heading: "Where the work can go next",
        paragraphs: [
          "The next opportunities are more specific search descriptions for each service page, practical travel guides and regular search checks.",
        ],
      },
    ],
  },
};
