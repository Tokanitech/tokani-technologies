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
      "Explain your services clearly",
      "Help customers enquire with the right information",
      "Create a consistent, credible digital presence",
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
      "Give each customer a clear next step",
      "Reduce repeated manual administration",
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
      "Make responsibilities and status visible",
      "Connect the steps in a working process",
      "Build useful capability in manageable phases",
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
  "status": "Controlled rollout",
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
    status: "Live website",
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
    slug: "vatudei",
    name: "Vatudei Travel",
    category: "Travel & visa services",
    status: "In development",
    image: "/portfolio/portfolio-vatudei.jpg",
    description:
      "A website build centred on a women-led business, its real team and a guided route to the right service.",
    href: "/case-studies/vatudei",
    external: false,
    label: "Explore the project",
    highlights: [
      { feature: "Three-step Visa Navigator", benefit: "Guides customers toward a relevant support service based on their destination, visa category and circumstances." },
      { feature: "Mobile service navigation", benefit: "Helps customers arriving from social links find the right service and know what to enquire about." },
    ],
  },
  {
    slug: "dfc",
    name: "Discount Flight Centre",
    category: "Travel & trade communications",
    status: "Website & campaign work",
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
    status: "Original build & strategic revamp",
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
    status: "Website project",
    image: "/portfolio/portfolio-macquarie.jpg",
    description:
      "A structured online presence introducing the business, its services and customer contact pathways.",
    href: "https://macquarie-travel-site.vercel.app",
    external: true,
    label: "View the website",
    highlights: [
      { feature: "Dedicated service pages", benefit: "Help customers find corporate, visa, medical and group travel assistance." },
      { feature: "Corporate consultation pathway", benefit: "Give businesses a clear way to contact the team about their travel needs." },
    ],
  },
  {
    slug: "careers",
    name: "Tokani Careers",
    category: "Community technology",
    status: "Public platform",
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
    status: "Public tool",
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
    status: "Tokani demonstration",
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
    status: string;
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
  "name": "Tala Leka Logistics",
  "title": "From a business concept to a connected logistics platform.",
  "intro": "Tokani developed a custom last-mile fulfilment management system for Unravel Viti, designed around the operational requirements of Fiji businesses.",
  "image": "https://res.cloudinary.com/gbsz4bq3/image/upload/v1795688723/tala-leka/simulation-operations-2026.png",
  "status": "Controlled rollout",
  "challenge": "Unravel needed a structured way to manage NewWorld delivery orders, coordinate drivers, document handovers and reconcile work. The broader opportunity was to support both online and traditional merchants without requiring each merchant to operate its own delivery infrastructure.",
  "work": [
    "Designed connected management and dispatch, merchant and mobile driver interfaces.",
    "Implemented structured order intake, driver assignment, collection checks, delivery status and partial, failed and returned delivery workflows.",
    "Developed digital proof of delivery with recipient acknowledgement, photographs and signatures, plus branded statements and operational reporting.",
    "Built role-based access, merchant-scoped records, account provisioning and event-driven notification capabilities with controlled activation.",
    "Established separate production and simulation environments for demonstration, training and release verification."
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
  "outcome": "A deployed core platform and separate simulation environment provide the technological foundation for Unravel to offer a multi-merchant last-mile fulfilment service. NewWorld is the initial use case; other retailers, pharmacies and traditional merchants are potential expansion opportunities, subject to operational and handling requirements.",
  "boundary": "The platform is progressing through controlled rollout. Live acceptance, security and notification checks remain release gates; no claims are made about delivery volumes, financial results, regulatory approval or security certification. All screenshots and documents shown use fictional or simulation data.",
  "seoTitle": "Tala Leka Logistics Software — Fiji Custom Business Systems",
  "seoDescription": "Explore the Tala Leka logistics management system developed by Tokani for Unravel Viti: dispatch, merchant and driver portals, digital delivery evidence and reporting.",
  "dateModified": "2026-11-27T08:17:00+12:00",
  "url": "https://unravelfiji.com.fj/tala-leka-logistics"
},
  "unravel-viti": {
    name: "Unravel Viti",
    title: "Unravel Viti: a digital foundation for community-led tourism in Fiji.",
    intro:
      "Business discovery, a responsive tourism website and a guided enquiry system connecting customers, reservations and marketing insight.",
    image: "/portfolio/unravel-home-20260920.jpg",
    status: "Live website",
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
      "A live digital storefront at unravelfiji.com.fj with a guided enquiry journey, structured reservations emails, customer acknowledgements and aggregate enquiry measurement. The solution supports existing reservations workflows without requiring a new CRM.",
    boundary:
      "The website is live at unravelfiji.com.fj. An accepted enquiry is not a confirmed booking, payment or guaranteed inbox delivery. The website does not include a durable lead register or automatic quotation engine. Internal engineering verification is not independent security certification; customer time savings, booking growth and conversion improvements have not been measured here.",
    seoTitle: "Unravel Viti Tourism Website — Fiji",
    seoDescription:
      "See how Tokani built Unravel Viti’s Fiji tourism website, guided customer enquiries, branded acknowledgements, privacy-conscious analytics and ongoing software maintenance.",
    dateModified: "2026-12-14T11:28:00+12:00",
    url: "https://unravelfiji.com.fj/",
  },
  vatudei: {
    name: "Vatudei Travel",
    title: "Vatudei Travel: a clearer digital journey for visa and travel customers.",
    intro:
      "Website design and guided service navigation for a women-led travel and visa business in Fiji.",
    image: "/portfolio/portfolio-vatudei.jpg",
    status: "In development",
    challenge:
      "Vatudei needed an online presence that reflects its people and experience while helping customers understand what kind of assistance to ask for without turning a low-volume, walk-in-led business into an unnecessarily complex booking system.",
    work: [
      "Structured the website around destinations, visa-support services and travel assistance.",
      "Introduced the business through its official identity and real team and office photography.",
      "Built a three-step Visa Navigator that suggests a service from a destination, visa category and customer situation without presenting itself as an eligibility decision.",
      "Established responsive layouts and mobile navigation for customers arriving from phones and social links.",
      "Kept the next operational step enquiry-led, rather than adding appointment scheduling that the business does not currently need.",
    ],
    capabilities: [
      "Service discovery & UX",
      "Website development",
      "Guided service navigation",
      "Responsive mobile design",
      "Practical scope control",
    ],
    relatedServices: [
      { label: "Yavu — Websites & digital foundations", href: "/services/website-development" },
    ],
    outcome:
      "A website build and working service-navigation interface that can support a clearer first conversation with the Vatudei team while leaving unnecessary appointment complexity out of the first release.",
    boundary:
      "The project is in development. The agreed next step is a simple enquiry-led journey; appointment scheduling is deferred. This project does not claim live appointment booking, production email delivery or visa-eligibility assessment.",
    seoTitle: "Vatudei Travel & Visa Website — Fiji",
    seoDescription:
      "A Fiji travel and visa website case study covering service structure, guided navigation, responsive design and a deliberately simple enquiry-led customer journey.",
    dateModified: "2026-09-27T11:00:00+12:00",
  },
  dfc: {
    name: "Discount Flight Centre",
    title: "Discount Flight Centre: a Fiji travel website with interactive planning tools.",
    intro:
      "Website, interactive fare guidance and travel-planning tools for Discount Flight Centre in Fiji.",
    image: "/portfolio/portfolio-dfc.jpg",
    status: "Website & campaign work",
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
    dateModified: "2026-09-27T11:00:00+12:00",
    url: "https://dfc-main-website.vercel.app",
  },
  jad: {
    name: "JAD Travel",
    title: "JAD Travel website: from original build to second-generation revamp.",
    intro:
      "Original website development and a second-generation revamp for JAD Travel, a long-established Suva travel agency serving corporate, group, medical and specialist travel customers.",
    image: "/portfolio/portfolio-jad.jpg",
    status: "Original build & strategic revamp",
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
      "This case study describes the design, development and revamp work delivered. It does not claim a measured increase in sales, enquiries or search rankings. Before screenshots were supplied for this review; current screenshots were captured on 6 October 2026. The old Groups and Visa pages were reported as unavailable. Benefits described here are intended outcomes, not measured results.",
    seoTitle: "JAD Travel Website Build & Revamp — Fiji",
    seoDescription:
      "JAD Travel website revamp in Fiji: before-and-after comparisons, React development, Resend enquiry emails, branded acknowledgements and Cloudflare Turnstile protection.",
    dateModified: "2026-10-06T18:49:00+12:00",
    url: "https://jadtravelfiji.com/",
  },
};
