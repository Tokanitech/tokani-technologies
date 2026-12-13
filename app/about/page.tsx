import Link from "next/link";
import ConnectedStory from "../components/connected-story";
import { Breadcrumbs, Cta, PageIntro } from "../components/ui";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "About Tokani — Your Friend in Technology",
  "Meet Fiji-based Tokani Technologies and founder Desmond Bale. Learn how we approach websites, CRM and business systems by listening first.",
  "/about",
);
const steps = [
  [
    "Listen",
    "Understand your organisation’s purpose, customers, staff and operating environment. Ask how work is done today, what is difficult and what a successful outcome would look like.",
  ],
  [
    "Understand",
    "Map the existing process, responsibilities, information and bottlenecks. Consider existing systems, budget, connectivity, data sensitivity and the people affected before choosing technology.",
  ],
  [
    "Recommend",
    "Compare practical alternatives: improve an existing tool, introduce a website or CRM, or build a custom application. Agree priorities, deliverables, costs, acceptance criteria and what is outside scope.",
  ],
  [
    "Build & grow",
    "Develop in manageable phases, demonstrate progress and test important workflows, access rules and failure cases as appropriate. Agree release readiness, handover, support and improvements based on feedback.",
  ],
];
export default function About() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
      </div>
      <PageIntro
        eyebrow="Tokani means friend"
        title="Technology should feel more human."
        description="A good technology partner listens, gives honest advice and helps you move forward without pushing you into things you do not need."
      />
      <section className="section wrap compact-top">
        <div className="split">
          <h2>
            We begin with
            <br />
            the business.
          </h2>
          <div>
            <p>
              Tokani began with a simple idea: technology should feel less
              complicated, more practical and more human.
            </p>
            <p>
              Sometimes the next step is a professional website and business
              email. Sometimes it is better customer follow-up or a workflow
              built around the organisation. Sometimes the best advice is to
              wait.
            </p>
            <p>
              Our goal is to help you use the right technology at the right
              time.
            </p>
          </div>
        </div>
        <div className="founder-card">
          <div>
            <p className="eyebrow">Meet the founder</p>
            <h2>Desmond Bale</h2>
            <p className="founder-role">Founder · Tokani Technologies</p>
          </div>
          <div>
            <p>
              Desmond brings a practical understanding of corporate sales,
              travel and customer service to Tokani’s work. His focus is on
              technology that fits how Fiji businesses operate, with clear
              commercial purpose and room to grow.
            </p>
            <p>
              Based in Suva, he works with clients to understand the problem,
              define a useful first step and keep delivery grounded in the
              business.
            </p>
            <a className="text-link" href="mailto:desmond@tokani.com.fj">
              Contact Desmond directly ↗
            </a>
          </div>
        </div>
        <div className="section-heading" id="approach">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>
              A clear next step.
              <br />
              At every stage.
            </h2>
          </div>
        </div>
        <ConnectedStory centre="Tokani" caption="Our approach · Explore the four stages" items={steps.map(([name,detail])=>({name,detail}))} />
        <ol className="process-grid">
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span className="step-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Development in practice</p>
            <h2>Different businesses. Different solutions.</h2>
          </div>
          <p>These projects demonstrate how the scope and design decisions follow the business requirement, rather than a predetermined technology package.</p>
        </div>
        <div className="related-case-grid client-approach-grid">
          <article className="related-case-card">
            <h3>Unravel Viti: start with a useful foundation.</h3>
            <p>A tourism and transport website made the launch offering easier to explore. A separate logistics requirement called for an operational system, not just more website pages. Tala Leka connects order handling, dispatch, driver workflows and delivery evidence in a controlled rollout.</p>
            <div className="related-service-links">
              <Link className="text-link" href="/case-studies/unravel-viti">Website case study →</Link>
              <Link className="text-link" href="/case-studies/tala-leka">Tala Leka case study →</Link>
            </div>
          </article>
          <article className="related-case-card">
            <h3>JAD Travel: improve based on a deeper understanding.</h3>
            <p>We critically reviewed the original build and refined the website around JAD’s specialist services, experienced consultants and customer enquiries. Server-side checks and branded acknowledgement emails support the enquiry workflow.</p>
            <Link className="text-link" href="/case-studies/jad">See the original build and revamp →</Link>
          </article>
          <article className="related-case-card">
            <h3>Discount Flight Centre: guide decisions without replacing expertise.</h3>
            <p>Fare guidance and a travel preparation planner help customers organise information before speaking with a consultant. The tools do not claim to provide live quotes or guarantee airline availability.</p>
            <Link className="text-link" href="/case-studies/dfc">See the interactive tools →</Link>
          </article>
          <article className="related-case-card">
            <h3>Vatudei Travel: avoid unnecessary complexity.</h3>
            <p>A guided visa-service navigator fits the needs of a walk-in-led business better than a complex appointment system at this stage. The project is in development; the navigator is not a visa eligibility decision tool.</p>
            <Link className="text-link" href="/case-studies/vatudei">See the scope decisions →</Link>
          </article>
        </div>
        <div className="case-summary">
          <p className="eyebrow">Responsible delivery</p>
          <h2>Clear commitments, practical checks and honest reporting.</h2>
          <p>We aim to agree the cost of building and operating the solution, who can access information, how changes are reviewed and how the solution will be supported. The extent of testing, security controls and release checks depends on the agreed scope and risk. We distinguish demonstrations, pilots and live services, and do not claim measured business benefits or certification without evidence.</p>
          <Link className="text-link" href="/services">Explore the solutions we offer →</Link>
          <p>Our engineering approach connects business discovery with secure design, verification, controlled releases and ongoing care within agreed scope.</p>
          <Link className="text-link" href="/engineering-assurance">Explore Engineering &amp; Assurance →</Link>
        </div>
        <div className="values-grid">
          {[
            [
              "We care deeply",
              "About the customer, the business outcome and the quality of our work.",
            ],
            [
              "We listen first",
              "Advice begins with understanding how the business actually works.",
            ],
            [
              "We keep it practical",
              "Clear explanations and technology with a useful job to do.",
            ],
            [
              "We grow together",
              "A relationship that can develop as your needs change.",
            ],
          ].map(([t, p]) => (
            <article key={t}>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
