export const services = [
  {
    slug: "website-development",
    stage: "Yavu",
    label: "Website",
    meaning: "Foundation",
    number: "01",
    title: "Website development in Fiji",
    short: "A professional place to start.",
    cardSummary: "Website, professional email and first-year hosting.",
    description:
      "Give customers a clear picture of your business and a simple way to get in touch. Tokani builds websites around your services, your customers and the way you work.",
    price: "FJD 500",
    priceNote: "Foundation package",
    includes: [
      "Up to five website pages",
      "1 professional business email mailbox",
      "First 12 months of hosting, SSL and analytics setup",
      "Practical launch handover",
    ],
    fit: "For a new business, an SME relying on social media, or an established business whose website no longer reflects its work.",
    outcomes: [
      "Be easier to find online",
      "Present your services professionally",
      "Receive enquiries with the details you need",
      "Give customers clear, current business information",
    ],
    deliverables: [
      [
        "Discover and structure",
        "We clarify your services, audiences and enquiry process before deciding what goes on each page.",
      ],
      [
        "Design and build",
        "A responsive website using your identity, clear writing and suitable imagery, with an enquiry journey that fits your business.",
      ],
      [
        "Prepare for search",
        "Descriptive page titles, headings, image text, a sitemap and the technical foundations that help search engines understand the site.",
      ],
      [
        "Launch and hand over",
        "We agree domain and email arrangements, check the customer journey and explain how updates and support will work.",
      ],
    ],
    boundary:
      "Final page content, mailbox and domain arrangements, revisions, support and renewal costs are recorded in your written quotation. Extra functionality is scoped separately.",
    example: "unravel-viti",
  },
  {
    slug: "crm-workflows",
    stage: "Tubu",
    label: "Website + CRM",
    meaning: "Growth",
    number: "02",
    title: "CRM & business workflows",
    short: "Organise enquiries, customers and follow-up.",
    cardSummary: "Website, CRM and practical follow-up for a small team.",
    description:
      "Bring website enquiries, customer records and follow-up into one practical process. We help Fiji SMEs introduce CRM and workflows that a small team can actually maintain.",
    price: "FJD 1,650",
    priceNote: "SME digitisation package",
    includes: [
      "Up to eight website pages",
      "2 professional business email mailboxes",
      "CRM setup for one user",
      "Lead pipeline, tasks and basic automation",
      "First 12 months of hosting and included software licences",
    ],
    fit: "For teams losing track of enquiries across inboxes, spreadsheets, phone calls and messages, or looking for a more consistent follow-up process.",
    outcomes: [
      "See which enquiries need attention",
      "Keep customer information in one place",
      "Follow up consistently, with a clear next step",
      "Bring agreed reservation and admin steps into one process",
      "Spend less time on repeated administration",
    ],
    deliverables: [
      [
        "Map the current process",
        "We look at how an enquiry arrives, who responds and what happens before a sale or service is confirmed.",
      ],
      [
        "Set up your CRM",
        "A focused customer record and pipeline with the fields and stages your team needs. The tool is chosen to suit the agreed requirements.",
      ],
      [
        "Connect useful steps",
        "Agreed forms, tasks and basic automation help information reach the right person. Complex integrations are quoted separately.",
      ],
      [
        "Help the team use it",
        "Practical handover covers everyday follow-up, access and keeping records useful.",
      ],
    ],
    boundary:
      "The quotation confirms the selected tool, licence, user allowance, agreed automation, data preparation, training and recurring costs. We do not assume every existing system needs replacing.",
    example: null,
  },
  {
    slug: "custom-systems",
    stage: "Qaqa",
    label: "Custom systems",
    meaning: "Strength",
    number: "03",
    title: "Custom business systems & applications",
    short: "Build around the way you work.",
    cardSummary: "Portals, operational workflows, integrations and practical automation.",
    description:
      "When standard tools no longer fit, Tokani helps turn an operational problem into a focused application. Start with a defined workflow, prove it works, then expand when there is a reason.",
    price: "From FJD 2,500",
    priceNote: "Scope-based quotation",
    includes: [
      "Portals and operational workflows",
      "Integrations and practical automation",
      "Custom applications and reporting",
    ],
    fit: "For organisations with a specific process that is difficult to manage through disconnected tools, repeated data entry or manual approvals.",
    outcomes: [
      "Connect the steps your teams already follow",
      "Give managers a clear view of progress",
      "Automate repeated work where it makes sense",
      "Work with the systems you want to keep",
      "Grow in manageable phases",
    ],
    deliverables: [
      [
        "Define the problem",
        "Agree the users, workflow, information, access rules and the result the first version must deliver.",
      ],
      [
        "Design the first phase",
        "Prioritise essential functions and clarify dependencies, operating costs and what will remain outside the first release.",
      ],
      [
        "Build and verify",
        "Develop the agreed application with server-side validation, appropriate access controls and checks for important failure cases.",
      ],
      [
        "Pilot and improve",
        "Use real workflow feedback to refine the system, with support and future phases agreed explicitly.",
      ],
    ],
    boundary:
      "The starting price applies to a small, clearly defined scope. Multi-user platforms, complex integrations and operational systems require their own assessment and quotation.",
    example: null,
  },
] as const;
export const projects = [
  {
  "slug": "tala-leka",
  "name": "Tala Leka Logistics",
  "category": "Custom business systems · Logistics",
  "image": "https://res.cloudinary.com/gbsz4bq3/image/upload/v1795688723/tala-leka/simulation-operations-2026.png",
  "description": "A connected last-mile fulfilment management platform developed for Unravel Viti, with management, merchant and driver applications.",
  "href": "/case-studies/tala-leka",
  "external": false,
  "label": "Explore the system",
    highlights: [
      { feature: "Dispatch & merchant access", benefit: "Coordinate orders and driver assignments while merchants follow their own deliveries." },
      { feature: "Digital proof of delivery", benefit: "Record handovers with photos and recipient signatures where required." },
      { feature: "Delivery reports & statements", benefit: "Review exceptions and reconcile completed work by merchant." },
    ],
},
  {
    slug: "unravel-viti",
    name: "Unravel Viti",
    category: "Tourism & transport",
    image: "/portfolio/unravel-home-20260920.jpg",
    description:
      "A community-led tourism website with guided customer enquiries, branded communications and ongoing engineering care.",
    href: "/case-studies/unravel-viti",
    external: false,
    label: "Read the case study",
    highlights: [
      { feature: "Experience & transfer pages", benefit: "Give visitors clear starting points for cultural experiences and transport." },
      { feature: "Responsive photo galleries", benefit: "Show authentic client photography in layouts suited to phones and desktops." },
      { feature: "Guided enquiries", benefit: "Collect relevant journey details, send structured requests and acknowledge customers." },
      { feature: "Engineering assurance", benefit: "Test critical enquiry flows and maintain the software through reviewed updates." },
    ],
  },
  {
    slug: "dfc",
    name: "Discount Flight Centre",
    category: "Travel & trade communications",
    image: "/portfolio/portfolio-dfc.jpg",
    description:
      "A travel website with custom fare guidance, enquiry context and a before-you-travel planning tool.",
    href: "/case-studies/dfc",
    external: false,
    label: "Read the case study",
    highlights: [
      { feature: "Fare Pick Helper", benefit: "Compare baggage, flexibility and refund trade-offs for selected airlines before requesting a quote." },
      { feature: "Enquiries with fare context", benefit: "Carry selected airline and fare preferences into the conversation with DFC." },
      { feature: "Before You Travel Planner", benefit: "Check trip preparations and pick up where you left off in the same browser." },
    ],
  },
  {
    slug: "jad",
    name: "JAD Travel",
    category: "Corporate & specialist travel",
    image: "/portfolio/portfolio-jad.jpg",
    description:
      "A website revamp with clearer services, protected enquiry forms and branded email acknowledgements.",
    href: "/case-studies/jad",
    external: false,
    label: "Read the case study",
    highlights: [
      { feature: "Specialist service pages", benefit: "Help corporate, group, medical and visa customers find the right service and consultant." },
      { feature: "Eight enquiry journeys", benefit: "Send enquiries to reservations through Resend and acknowledge receipt with branded emails." },
      { feature: "Cloudflare Turnstile", benefit: "Helps limit automated form spam before enquiries reach the team." },
    ],
  },
  {
    slug: "macquarie",
    name: "Macquarie Travelworld",
    category: "Travel services",
    image: "/portfolio/portfolio-macquarie.jpg",
    description:
      "A structured online presence introducing the business, its services and customer contact pathways.",
    href: "/case-studies/macquarie",
    external: false,
    label: "Read the case study",
    highlights: [
      { feature: "Dedicated service pages", benefit: "Help customers find corporate, visa, medical and group travel assistance." },
      { feature: "Corporate consultation pathway", benefit: "Give businesses a clear way to contact the team about their travel needs." },
    ],
  },
  {
    slug: "careers",
    name: "Tokani Careers",
    category: "Community technology",
    image: "/portfolio/portfolio-careers.jpg",
    description:
      "A Fiji-focused tool for exploring subjects, careers and study pathways.",
    href: "https://careers.tokani.com.fj",
    external: true,
    label: "Explore Careers",
    highlights: [
      { feature: "School subject matching", benefit: "Explore careers related to the subjects students already study or are considering." },
      { feature: "Fiji study pathways", benefit: "Identify programme options to discuss with parents, teachers or institutions." },
    ],
  },
  {
    slug: "quote-my-job",
    name: "Quote My Job",
    category: "Tools for small businesses",
    image: "/portfolio/portfolio-quote-my-job.svg",
    description:
      "A job-costing and pricing tool for builders and tradespeople.",
    href: "https://quotemyjob.tokani.com.fj",
    external: true,
    label: "Explore the tool",
    highlights: [
      { feature: "Job cost breakdown", benefit: "Bring labour, materials and other job costs into one calculation in FJD." },
      { feature: "Pricing estimates", benefit: "Compare estimated job cost with a suggested quote before deciding what to charge." },
    ],
  },
  {
    slug: "fnu",
    name: "FNU Programme Finder",
    category: "Education",
    image: "/portfolio/portfolio-fnu.jpg",
    description:
      "An institution-specific demonstration of programme navigation. It is not an official FNU platform or an admission decision tool.",
    href: "https://fnu-careers-app.vercel.app",
    external: true,
    label: "View the demonstration",
    highlights: [
      { feature: "Programme navigation", benefit: "Demonstrates how prospective students could explore FNU study options in one place." },
      { feature: "Careers and study guidance", benefit: "Gives students a starting point for questions to confirm directly with FNU." },
    ],
  },
];
export const caseStudies: Record<
  string,
  {
    name: string;
    title: string;
    intro: string;
    image: string;
    glance: { requirement: string; problem: string; delivered: string; benefit: string };
    challenge: string;
    work: string[];
    capabilities: string[];
    relatedServices: { label: string; href: string }[];
    outcome: string;
    boundary: string;
    seoTitle: string;
    seoDescription: string;
    dateModified: string;
    url?: string;
  }
> = {
  "tala-leka": {
    glance: {
      requirement: "Unravel Viti needed to run deliveries for merchants, starting with NewWorld orders.",
      problem: "Without a structured process, it is hard to coordinate drivers, document handovers and reconcile the work.",
      delivered: "Connected management, merchant and driver applications, with proof of delivery and reporting.",
      benefit: "Designed to keep each delivery traceable from order to handover.",
    },
  "name": "Tala Leka Logistics",
  "title": "From a business concept to a connected logistics platform.",
  "intro": "Tokani developed a custom last-mile fulfilment management system for Unravel Viti, designed around the operational requirements of Fiji businesses.",
  "image": "https://res.cloudinary.com/gbsz4bq3/image/upload/v1795688723/tala-leka/simulation-operations-2026.png",
  "challenge": "Unravel needed a structured way to manage NewWorld delivery orders, coordinate drivers, document handovers and reconcile work. The broader opportunity was to support both online and traditional merchants without requiring each merchant to operate its own delivery infrastructure.",
  "work": [
    "Designed connected management and dispatch, merchant and mobile driver interfaces.",
    "Implemented structured order intake, driver assignment, collection checks, delivery status and partial, failed and returned delivery workflows.",
    "Developed digital proof of delivery with recipient acknowledgement, photographs and signatures, plus branded statements and operational reporting.",
    "Built role-based access, merchant-scoped records, account provisioning and event-driven notification capabilities.",
    "Established separate production and simulation environments so teams can explore and train without touching customer records."
  ],
  "capabilities": [
    "Business process design",
    "Multi-user application development",
    "Mobile-first driver workflows",
    "Database architecture and role-based access",
    "Automated PDF generation",
    "Event-driven email workflows",
    "Version control and regression testing"
  ],
  "relatedServices": [
    {
      "label": "QAQA — Custom systems & applications",
      "href": "/services/custom-systems"
    }
  ],
  "outcome": "One connected platform gives Unravel the technology to coordinate merchants, dispatch and drivers, and to keep each delivery traceable from order to handover. It is designed around NewWorld orders first, with a model that can suit other retailers, pharmacies and traditional merchants, subject to operational and handling requirements.",
  "boundary": "This case study describes what the system is designed to do. No claims are made about delivery volumes, financial results, regulatory approval or security certification. All screenshots and documents shown use fictional or simulation data.",
  "seoTitle": "Tala Leka Logistics Software — Fiji Custom Business Systems",
  "seoDescription": "Explore the Tala Leka logistics management system developed by Tokani for Unravel Viti: dispatch, merchant and driver portals, digital delivery evidence and reporting.",
  "dateModified": "2026-12-23T00:10:00+12:00"
},
  "unravel-viti": {
    glance: {
      requirement: "A clear starting point online for transport, cultural experiences and community tourism.",
      problem: "The website had to explain a wide offer simply, and collect different details for a tour, a transfer or a custom trip.",
      delivered: "A tourism website with experience pages, a guided enquiry and branded acknowledgements.",
      benefit: "Designed to give the reservations team clearer, more complete requests.",
    },
    name: "Unravel Viti",
    title: "Unravel Viti: a digital foundation for community-led tourism in Fiji.",
    intro:
      "Business discovery, a responsive tourism website and a guided enquiry system connecting customers, reservations and marketing insight.",
    image: "/portfolio/unravel-home-20260920.jpg",
    challenge:
      "Unravel’s vision spans transport, cultural experiences and community opportunity. The first website needed to give customers a clear starting point without forcing every future ambition into launch.",
    work: [
      "Mapped transfers, cultural experiences and enquiry paths into a site structure that keeps the launch offer understandable.",
      "Built dedicated experience pages with reusable editorial layouts and authentic client photography.",
      "Implemented responsive image delivery and gallery-specific crops for an image-heavy tourism experience on desktop and mobile.",
      "Added customer review presentation while keeping the published testimonial format privacy-conscious.",
      "Prepared descriptive metadata, page hierarchy and internal links around Fiji tourism, Suva experiences and transport-related search intent.",
      "Developed a four-stage Discover, Plan, Connect and Review enquiry journey with service-specific questions and preselected campaign links.",
      "Connected structured reservations notifications and branded customer acknowledgements with a summary of submitted details.",
      "Implemented server-side validation, bot verification, duplicate-send safeguards, failure handling and privacy-conscious enquiry analytics.",
      "Maintained the deployed website through automated checks, dependency review, security remediation and controlled releases.",
    ],
    capabilities: [
      "Business discovery & service architecture",
      "Fiji tourism UX",
      "Responsive website development",
      "Image performance workflow",
      "Local SEO foundations",
      "Guided enquiry design & email integration",
      "Secure server-side processing & automated testing",
      "Enquiry analytics & ongoing software maintenance",
    ],
    relatedServices: [
      { label: "Yavu — Websites & digital foundations", href: "/services/website-development" },
      { label: "Guided enquiry solutions", href: "/services/guided-enquiries" },
    ],
    outcome:
      "A digital storefront at unravelfiji.com.fj with a guided enquiry journey, structured reservations emails, customer acknowledgements and aggregate enquiry measurement. The solution supports existing reservations workflows without requiring a new CRM.",
    boundary:
      "An accepted enquiry is not a confirmed booking, payment or guaranteed inbox delivery. The website does not include a durable lead register or automatic quotation engine. Internal engineering verification is not independent security certification; customer time savings, booking growth and conversion improvements have not been measured here.",
    seoTitle: "Unravel Viti Tourism Website — Fiji",
    seoDescription:
      "See how Tokani built Unravel Viti’s Fiji tourism website, guided customer enquiries, branded acknowledgements, privacy-conscious analytics and ongoing software maintenance.",
    dateModified: "2026-12-23T00:10:00+12:00",
    url: "https://unravelfiji.com.fj/",
  },
  dfc: {
    glance: {
      requirement: "More than a general travel website for customers planning flights and holidays.",
      problem: "Customers needed help comparing fares, preparing for travel and reaching the right consultant.",
      delivered: "A travel website with the Fare Pick Helper, a travel planner and enquiries that carry the customer’s fare choices.",
      benefit: "Designed to help customers ask for a quote with their preferences already clear.",
    },
    name: "Discount Flight Centre",
    title: "Discount Flight Centre: a Fiji travel website with interactive planning tools.",
    intro:
      "Website, interactive fare guidance and travel-planning tools for Discount Flight Centre in Fiji.",
    image: "/portfolio/portfolio-dfc.jpg",
    challenge:
      "DFC needed more than a general travel website. Customers also need help understanding fare trade-offs, preparing for travel and reaching the right consultant without mistaking general guidance for a live airline quote.",
    work: [
      "Created clearer entry points for flights, holidays, visa support, existing bookings, corporate travel and other specialist assistance.",
      "Built an interactive Fare Pick Helper that lets customers compare fare-family trade-offs around price, baggage, flexibility and refundability across selected airlines.",
      "Connected selected airline and fare choices into the enquiry pathway so a customer can carry useful context into the conversation with DFC.",
      "Built a Before You Travel Planner covering passports, visas, booking details, baggage, insurance, assistance and airport preparation, with progress stored in the customer’s browser.",
      "Extended DFC’s identity and travel expertise into service content, trade communications and search-oriented page structure.",
    ],
    capabilities: [
      "Travel-industry UX",
      "Interactive fare comparison",
      "Client-side planning workflow",
      "Service pathway design",
      "SEO & content architecture",
    ],
    relatedServices: [
      { label: "Yavu — Websites & digital foundations", href: "/services/website-development" },
      { label: "Qaqa — Custom systems & applications", href: "/services/custom-systems" },
    ],
    outcome:
      "A more useful travel website that combines service discovery with practical decision-support tools, while keeping live pricing, availability and final fare-rule confirmation with DFC consultants.",
    boundary:
      "The fare guide is general guidance rather than a live quote or guarantee of availability. Airline rules vary by route, operating carrier, fare basis and travel date. The outcomes here describe delivered design, content and interactive functionality; no increase in sales, search rankings or enquiry conversion is claimed.",
    seoTitle: "DFC Travel Website & Fare Tools — Fiji",
    seoDescription:
      "See how Tokani combined a Fiji travel website with interactive fare guidance, enquiry context and a browser-based before-you-travel planning tool.",
    dateModified: "2026-12-23T00:10:00+12:00",
    url: "https://dfc-main-website.vercel.app",
  },
  jad: {
    glance: {
      requirement: "A website that represents a long-established Suva travel business and its specialist services.",
      problem: "Our first version left room to show those services, and the consultants behind them, more clearly.",
      delivered: "The original website, then a revamp with specialist service pages and eight connected enquiry forms.",
      benefit: "Designed to help customers find the right service and consultant.",
    },
    name: "JAD Travel",
    title: "JAD Travel website: from original build to second-generation revamp.",
    intro:
      "Original website development and a second-generation revamp for JAD Travel, a long-established Suva travel agency serving corporate, group, medical and specialist travel customers.",
    image: "/portfolio/portfolio-jad.jpg",
    challenge:
      "The first build gave JAD a modern digital foundation, but launch also gave us a real product to assess. The next question was whether the website represented a long-established Fiji travel business as clearly as it could: corporate and group travel, medical-travel coordination, visa assistance, specialist consultants and the customer pathways that connect those services.",
    work: [
      "Designed and developed the original JAD website as a custom React, TypeScript, Vite and Tailwind build rather than a template-based site.",
      "Reviewed our own first version against the way JAD actually works, customer needs, regional competitors and stronger international travel websites.",
      "Reduced generic travel-agency content and strengthened the information architecture around Fiji corporate travel, group travel, medical-travel coordination, visa assistance and specialist customer pathways.",
      "Made real consultants and their areas of expertise more visible across relevant service pages so customers can see the people behind the service.",
      "Refined responsive layouts, typography, enquiry journeys, page titles, descriptions, structured data and route-specific search metadata as the platform matured.",
      "Kept the revamp iterative: improve what evidence justified, preserve what worked and avoid adding complexity simply because the technology allowed it.",
      "Connected eight enquiry types, including medical, visa, group and contact forms, to Resend notifications for the reservations team and separate branded customer acknowledgements.",
      "Integrated Cloudflare Turnstile token verification on the server, production hostname checks, schema validation, submission throttling and sanitised email content.",
    ],
    capabilities: [
      "Digital product lifecycle",
      "Business & content strategy",
      "Travel-industry UX",
      "Responsive website development",
      "SEO & content architecture",
      "Iterative technical refinement",
      "Resend integration & branded email design",
      "Cloudflare Turnstile & server-side validation",
      "Enquiry workflow & failure handling",
    ],
    relatedServices: [
      { label: "Yavu — Websites & digital foundations", href: "/services/website-development" },
    ],
    outcome:
      "The result is not simply a redesigned travel website. It is a documented progression from first build to a more focused second-generation platform for a Suva travel agency, showing Tokani’s ability to launch, review its own work critically and improve a digital product as understanding of the business deepens.",
    boundary:
      "This case study describes the design, development and revamp work delivered. It does not claim a measured increase in sales, enquiries or search rankings. Search results are dated observations, not a before-and-after comparison. Before screenshots were supplied for this review; current screenshots were captured on 6 October 2026. The old Groups and Visa pages were reported as unavailable. Benefits described here are intended outcomes, not measured results.",
    seoTitle: "JAD Travel Website & SEO Case Study — Fiji",
    seoDescription:
      "How Tokani built and revamped JAD Travel’s website in Fiji: clearer corporate travel services, original guides, connected enquiries and dated Google search results.",
    dateModified: "2026-12-23T00:10:00+12:00",
    url: "https://jadtravelfiji.com/",
  },
  macquarie: {
    glance: {
      requirement: "A website that introduces an agency whose history in Fiji goes back to 1951.",
      problem: "It had to lead with corporate travel and still explain visa, medical, group and car rental services.",
      delivered: "A website with a page for each main service and contact details throughout.",
      benefit: "Designed to help customers find the right service and reach the team.",
    },
    name: "Macquarie Travelworld",
    title: "Macquarie Travelworld: a corporate travel website for a long-established Fiji agency.",
    intro:
      "A website that puts corporate travel first, with dedicated pages for the visa, medical, group and car rental services around it.",
    image: "/portfolio/portfolio-macquarie.jpg",
    challenge:
      "Macquarie Travelworld traces its history in Fiji to 1951 and focuses on corporate travel. Its website needed to introduce that experience, explain a broad set of travel services and give customers a clear way to reach the team.",
    work: [
      "Led the homepage with corporate travel management, supported by the agency’s history and experience.",
      "Created dedicated pages for corporate travel, visa services, medical travel, group travel and Hertz car rental.",
      "Set out the agency’s history, industry recognition and affiliations on an About page.",
      "Made phone, email and office details easy to find throughout the site.",
      "Built responsive layouts for phones, tablets and desktops, with a skip link and labelled page regions.",
      "Added business details to the homepage in a structured format that search engines can read.",
    ],
    capabilities: [
      "Travel-industry UX",
      "Service & content architecture",
      "Responsive website development",
      "SEO foundations",
    ],
    relatedServices: [
      { label: "Yavu — Websites & digital foundations", href: "/services/website-development" },
    ],
    outcome:
      "A structured website that presents Macquarie Travelworld as a corporate travel specialist and gives each of its main services a page of its own.",
    boundary:
      "This case study covers the website’s structure, content and dated search results. It does not assess online form delivery or claim an increase in sales, enquiries or search rankings. Statements about the agency’s history come from its own website.",
    seoTitle: "Macquarie Travelworld Website Case Study — Fiji",
    seoDescription:
      "How Tokani built a corporate travel website for Macquarie Travelworld in Fiji, with dedicated service pages and dated Google search results.",
    dateModified: "2026-12-23T00:10:00+12:00",
    url: "https://www.macquarietravelfiji.com/",
  },
};
