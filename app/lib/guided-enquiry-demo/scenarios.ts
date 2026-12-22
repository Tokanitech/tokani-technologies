// Scenario definitions for the Guided Enquiries demonstration.
//
// This file is data only. To add an industry, add a scenario here and give it an
// icon in app/components/guided-enquiry-demo.tsx. The engine, the review and both
// previews work from these definitions.
//
// - An option's text is also its value.
// - A question with `when` is asked only while at least one of its rules is true.
//   Rules can only look at questions that come earlier in the same scenario.
// - Every business name and answer here is fictional. Never ask for personal
//   details, addresses, dates of birth, passport numbers or medical information.

export type Rule = { question: string; is: readonly string[] } | { question: string; atLeast: number };

type QuestionBase = {
  id: string;
  /** The question, in the customer's words. */
  ask: string;
  /** Short name used in the review and both previews. */
  label: string;
  when?: readonly Rule[];
};
export type ChoiceQuestion = QuestionBase & {
  kind: "choice";
  options: readonly string[];
  optional?: boolean;
  /** Leaves out the option already chosen for this other question. */
  notSameAs?: string;
};
export type CountQuestion = QuestionBase & { kind: "count"; min: number; max: number; start: number };
export type Question = ChoiceQuestion | CountQuestion;

export type Step = { title: string; questions: readonly Question[] };

export type Scenario = {
  id: string;
  name: string;
  /** Fictional business shown in the previews. */
  business: string;
  team: string;
  steps: readonly Step[];
  /** What staff could do next. The first match is used; the last has no rule. */
  nextActions: readonly { when?: readonly Rule[]; text: string }[];
  /** What the customer is told happens next. */
  customerNext: string;
};

const timing = ["This month", "Next month", "In 2 to 3 months", "My dates are flexible"] as const;

export const scenarios: readonly Scenario[] = [
  {
    id: "tours",
    name: "Tours and activities",
    business: "Sample Island Tours",
    team: "Reservations",
    steps: [
      {
        title: "Your experience",
        questions: [
          { id: "experience", kind: "choice", label: "Experience", ask: "What experience are you interested in?", options: ["Island day trip", "Cultural experience", "Private tour", "Adventure activity"] },
          { id: "style", kind: "choice", label: "Private or shared", ask: "Would you like a private or shared experience?", options: ["Shared with other guests", "Private for our group"], when: [{ question: "experience", is: ["Island day trip", "Cultural experience", "Adventure activity"] }] },
        ],
      },
      {
        title: "Your group",
        questions: [
          { id: "adults", kind: "count", label: "Adults", ask: "How many adults?", min: 1, max: 30, start: 2 },
          { id: "children", kind: "count", label: "Children", ask: "How many children?", min: 0, max: 20, start: 0 },
          { id: "childAges", kind: "choice", label: "Children’s ages", ask: "Which age range are the children in?", options: ["Under 5", "5 to 11", "12 to 17", "A mix of ages"], when: [{ question: "children", atLeast: 1 }] },
        ],
      },
      {
        title: "Dates and transfers",
        questions: [
          { id: "timing", kind: "choice", label: "Preferred timing", ask: "When would you like to go?", options: timing },
          { id: "stay", kind: "choice", label: "Staying in", ask: "Where are you staying?", options: ["Nadi", "Denarau", "Coral Coast", "Suva"], optional: true },
          { id: "transfers", kind: "choice", label: "Transfers", ask: "Do you need transfers?", options: ["Yes, please", "No, thank you"] },
          { id: "pickup", kind: "choice", label: "Pickup from", ask: "Where should we pick you up?", options: ["Hotel or resort", "Airport", "Town centre"], when: [{ question: "transfers", is: ["Yes, please"] }] },
        ],
      },
    ],
    nextActions: [
      { when: [{ question: "transfers", is: ["Yes, please"] }], text: "Check tour and vehicle availability together, then send one quote covering both." },
      { text: "Check availability for this group size, then send a quote with the suggested dates." },
    ],
    customerNext: "Our reservations team will check availability and reply with options and a price.",
  },
  {
    id: "travel",
    name: "Travel agencies",
    business: "Sample Travel Agency",
    team: "Travel consultants",
    steps: [
      {
        title: "Your trip",
        questions: [
          { id: "trip", kind: "choice", label: "Type of travel", ask: "What type of travel are you planning?", options: ["Holiday", "Business travel", "Group travel", "Multi-destination trip"] },
          { id: "groupSize", kind: "choice", label: "Group size", ask: "How large is the group?", options: ["10 to 19", "20 to 39", "40 or more"], when: [{ question: "trip", is: ["Group travel"] }] },
          { id: "groupNeeds", kind: "choice", label: "Group requirement", ask: "What matters most for the group?", options: ["Travelling on the same flights", "Coach transfers", "Meeting or event space"], when: [{ question: "trip", is: ["Group travel"] }] },
          { id: "travellers", kind: "count", label: "Travellers", ask: "How many people are travelling?", min: 1, max: 9, start: 2, when: [{ question: "trip", is: ["Holiday", "Business travel", "Multi-destination trip"] }] },
        ],
      },
      {
        title: "Where and when",
        questions: [
          { id: "from", kind: "choice", label: "Departing from", ask: "Where will you depart from?", options: ["Nadi", "Suva", "Outside Fiji"] },
          { id: "region", kind: "choice", label: "Destination", ask: "Where would you like to go?", options: ["Australia or New Zealand", "Pacific Islands", "Asia", "North America or Europe"] },
          { id: "stops", kind: "choice", label: "Number of stops", ask: "How many places would you like to visit?", options: ["Two", "Three", "Four or more"], when: [{ question: "trip", is: ["Multi-destination trip"] }] },
          { id: "timing", kind: "choice", label: "Preferred timing", ask: "When would you like to travel?", options: timing },
        ],
      },
      {
        title: "What to include",
        questions: [
          { id: "include", kind: "choice", label: "Quote for", ask: "What should we quote for?", options: ["Flights only", "Complete travel package"] },
          { id: "hotel", kind: "choice", label: "Accommodation", ask: "What accommodation do you prefer?", options: ["Good value", "Mid-range", "Premium"], when: [{ question: "include", is: ["Complete travel package"] }] },
          { id: "priority", kind: "choice", label: "Most important", ask: "What matters most to you?", options: ["Lowest fare", "Flexible dates and changes", "Shortest travel time"], optional: true },
        ],
      },
    ],
    nextActions: [
      { when: [{ question: "trip", is: ["Group travel"] }], text: "Ask airlines for group availability, then agree the booking conditions with the organiser." },
      { when: [{ question: "include", is: ["Complete travel package"] }], text: "Prepare flight and accommodation options to the preferred standard, then call to confirm." },
      { text: "Compare suitable fares and reply with two or three options." },
    ],
    customerNext: "A travel consultant will review your request and reply with suitable options.",
  },
  {
    id: "transport",
    name: "Transport services",
    business: "Sample Transport",
    team: "Dispatch",
    steps: [
      {
        title: "Your service",
        questions: [
          { id: "service", kind: "choice", label: "Service", ask: "What transport service do you need?", options: ["Airport transfer", "Staff transport", "Private group transfer", "Scheduled transport"] },
          { id: "direction", kind: "choice", label: "Arrival or departure", ask: "Are you arriving or departing?", options: ["Arriving", "Departing"], when: [{ question: "service", is: ["Airport transfer"] }] },
          { id: "frequency", kind: "choice", label: "How often", ask: "How often is the service needed?", options: ["Weekdays", "Every day", "Around shift times"], when: [{ question: "service", is: ["Staff transport", "Scheduled transport"] }] },
        ],
      },
      {
        title: "Your journey",
        questions: [
          { id: "from", kind: "choice", label: "Pickup", ask: "Where is the pickup?", options: ["Nadi Airport", "Denarau", "Coral Coast", "Suva"] },
          { id: "to", kind: "choice", label: "Destination", ask: "Where are you going?", options: ["Nadi Airport", "Denarau", "Coral Coast", "Suva"], notSameAs: "from" },
          { id: "way", kind: "choice", label: "Journey", ask: "One way or return?", options: ["One way", "Return"] },
          { id: "back", kind: "choice", label: "Return timing", ask: "When is the return journey?", options: ["Same day", "Within a week", "To be confirmed"], when: [{ question: "way", is: ["Return"] }] },
        ],
      },
      {
        title: "Passengers and luggage",
        questions: [
          { id: "passengers", kind: "count", label: "Passengers", ask: "How many passengers?", min: 1, max: 60, start: 4 },
          { id: "luggage", kind: "choice", label: "Luggage", ask: "How much luggage?", options: ["No large bags", "1 to 3 bags", "4 to 8 bags", "More than 8 bags"] },
          { id: "timing", kind: "choice", label: "Preferred timing", ask: "When is the service needed?", options: timing },
        ],
      },
    ],
    nextActions: [
      { when: [{ question: "service", is: ["Staff transport", "Scheduled transport"] }], text: "Match the passenger numbers to a vehicle and prepare a regular service quote." },
      { when: [{ question: "service", is: ["Airport transfer"] }], text: "Ask for the flight number, check a suitable vehicle and send the transfer price." },
      { text: "Check vehicle size and driver availability, then send a quote." },
    ],
    customerNext: "Our dispatch team will check vehicles for your journey and reply with a price.",
  },
  {
    id: "trades",
    name: "Trades and construction",
    business: "Sample Trades",
    team: "Job estimates",
    steps: [
      {
        title: "The work",
        questions: [
          { id: "work", kind: "choice", label: "Work needed", ask: "What type of work do you need?", options: ["New installation", "Repair", "Maintenance", "Site inspection"] },
          { id: "problem", kind: "choice", label: "Existing problem", ask: "What best describes the problem?", options: ["Leak or water damage", "Not working", "Worn or broken", "Not sure"], when: [{ question: "work", is: ["Repair"] }] },
          { id: "trade", kind: "choice", label: "Trade", ask: "Which trade is it for?", options: ["Plumbing", "Electrical", "Painting", "Building or carpentry"] },
        ],
      },
      {
        title: "The site",
        questions: [
          { id: "area", kind: "choice", label: "General location", ask: "Which area is the project in?", options: ["Suva area", "Nadi area", "Lautoka area", "Somewhere else"] },
          { id: "property", kind: "choice", label: "Property", ask: "What type of property is it?", options: ["Residential", "Commercial"] },
          { id: "access", kind: "choice", label: "Site access", ask: "What should we know about site access?", options: ["Business hours only", "After hours only", "Site induction required"], when: [{ question: "property", is: ["Commercial"] }] },
        ],
      },
      {
        title: "Size and timing",
        questions: [
          { id: "scope", kind: "choice", label: "Approximate scope", ask: "How big is the job?", options: ["Less than a day", "A few days", "A larger project", "Not sure yet"] },
          { id: "timing", kind: "choice", label: "Preferred timing", ask: "When would you like it done?", options: ["As soon as possible", "Within a month", "My timing is flexible"] },
        ],
      },
    ],
    nextActions: [
      { when: [{ question: "work", is: ["Repair"] }, { question: "scope", is: ["A larger project", "Not sure yet"] }], text: "Call to arrange a site visit before preparing the estimate." },
      { text: "Ask for photos of the area, then prepare an estimate." },
    ],
    customerNext: "Our team will review the job and contact you about an estimate or a site visit.",
  },
  {
    id: "hotels",
    name: "Hotels and events",
    business: "Sample Bay Hotel",
    team: "Events",
    steps: [
      {
        title: "Your occasion",
        questions: [
          { id: "event", kind: "choice", label: "Occasion", ask: "What are you planning?", options: ["Wedding", "Conference", "Private function", "Group accommodation"] },
          { id: "guests", kind: "choice", label: "Estimated guests", ask: "About how many guests?", options: ["Up to 30", "31 to 80", "81 to 150", "More than 150"] },
          { id: "timing", kind: "choice", label: "Preferred timing", ask: "When are you planning it for?", options: ["In the next 3 months", "In 3 to 6 months", "Later than 6 months", "My dates are flexible"] },
        ],
      },
      {
        title: "Venue and catering",
        questions: [
          { id: "venue", kind: "choice", label: "Venue", ask: "What kind of venue would suit?", options: ["Indoor", "Outdoor", "A mix of both"], when: [{ question: "event", is: ["Wedding", "Conference", "Private function"] }] },
          { id: "catering", kind: "choice", label: "Catering", ask: "Do you need catering?", options: ["Catering needed", "No catering"] },
          { id: "meals", kind: "choice", label: "Meal service", ask: "What style of meal service?", options: ["Buffet", "Plated meal", "Canapés", "Morning and afternoon tea"], when: [{ question: "catering", is: ["Catering needed"] }] },
        ],
      },
      {
        title: "Places to stay",
        questions: [
          { id: "stay", kind: "choice", label: "Accommodation", ask: "Will guests need accommodation?", options: ["Rooms needed", "No rooms needed"], when: [{ question: "event", is: ["Wedding", "Conference", "Private function"] }] },
          { id: "rooms", kind: "choice", label: "Estimated rooms", ask: "About how many rooms?", options: ["1 to 10", "11 to 25", "26 to 50", "More than 50"], when: [{ question: "stay", is: ["Rooms needed"] }, { question: "event", is: ["Group accommodation"] }] },
          { id: "help", kind: "choice", label: "Anything else", ask: "Would anything else help?", options: ["A venue visit", "Audio-visual equipment", "Airport transfers"], optional: true },
        ],
      },
    ],
    nextActions: [
      { when: [{ question: "event", is: ["Group accommodation"] }, { question: "stay", is: ["Rooms needed"] }], text: "Check room availability for the group first, then prepare one proposal." },
      { text: "Check the venue calendar, then offer a time to discuss the event." },
    ],
    customerNext: "Our events team will check availability and contact you to discuss a proposal.",
  },
];
