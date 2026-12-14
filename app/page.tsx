import Link from "next/link";
import WorkShowcase from "./components/work-showcase";
import ProductExplorer from "./components/product-explorer";
import ServiceJourney from "./components/service-journey";
import { Cta } from "./components/ui";
import ProjectCard from "./components/project-card";
import { projects } from "./lib/content";
import { pageMetadata } from "./lib/seo";
export const metadata = pageMetadata(
  "Websites & Business Systems in Fiji",
  "Tokani Technologies understands your business before designing websites, CRM workflows and custom systems in Fiji. Explore our approach and real client projects.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="home-hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Built in Fiji · Your friend in technology</p>
          <h1>
            Digital solutions
            <br />
            <span>built around</span> your business.
          </h1>
          <p className="lead">
            We understand your business before we build your technology.
          </p>
          <p className="hero-description">
            From websites and customer enquiries to CRM and custom operational systems, we help Fiji businesses choose and develop technology that fits the way they work.
          </p>
          <div className="actions">
            <Link className="button" href="/contact">
              Let’s talk about your business ↗
            </Link>
            <Link className="text-link" href="/our-work">
              Explore our work →
            </Link>
          </div>
        </div>
        <WorkShowcase examples={["tala-leka", "unravel-viti", "jad", "dfc"].map(slug => {
          const project = projects.find(project => project.slug === slug)!;
          return { slug: project.slug, name: project.name, image: project.image,
            summary: slug === "tala-leka" ? "Custom logistics & fulfilment platform" : slug === "unravel-viti" ? "Community-led tourism & transport" : slug === "jad" ? "Travel services & customer enquiries" : "Flight deals & travel planning",
            href: `/case-studies/${project.slug}` };
        })} />
      </section>
      <div className="principle-strip">
        <div className="wrap">
          <p>Understand the problem.</p>
          <p>Keep the solution practical.</p>
          <p>Build something useful.</p>
        </div>
      </div>
      <section className="section wrap" id="approach" aria-labelledby="approach-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How we develop solutions</p>
            <h2 id="approach-heading">The business comes first. Technology follows.</h2>
          </div>
          <p>We begin with the people who will use the solution, the work they need to do and the result the organisation wants to achieve. We recommend the simplest practical option, agree the scope and costs, then build, verify and improve with purpose.</p>
        </div>
        <div className="related-case-grid client-approach-grid">
          <article className="related-case-card">
            <p className="eyebrow">Unravel Viti · From foundation to operations</p>
            <h3>Support a business as its needs evolve.</h3>
            <p>We structured Unravel’s tourism and transport offering into a clear website. For its separate delivery operation, we developed Tala Leka: connected merchant, dispatch and driver workflows, with digital delivery evidence and reporting. The logistics platform is in controlled rollout.</p>
            <div className="related-service-links">
              <Link className="text-link" href="/case-studies/unravel-viti">Tourism website case study →</Link>
              <Link className="text-link" href="/case-studies/tala-leka">Logistics platform case study →</Link>
            </div>
          </article>
          <article className="related-case-card">
            <p className="eyebrow">JAD Travel · Review and improve</p>
            <h3>Make a website reflect the real business.</h3>
            <p>After the original build, we reviewed how JAD serves corporate, group and specialist travellers. We refined the service structure, made consultant expertise more visible and developed protected enquiry forms with branded acknowledgements.</p>
            <div className="related-service-links">
              <Link className="text-link" href="/case-studies/jad">Original build and revamp →</Link>
              <a className="text-link" href="https://jadtravelfiji.com/" target="_blank" rel="noreferrer">Visit JAD Travel <span className="sr-only">(opens in a new tab)</span> ↗</a>
            </div>
          </article>
          <article className="related-case-card">
            <p className="eyebrow">Discount Flight Centre · Useful customer tools</p>
            <h3>Help customers make better-informed enquiries.</h3>
            <p>We developed interactive fare guidance and a before-you-travel planner so customers can prepare for a conversation with a consultant. The tools support human advice rather than presenting guidance as live airline pricing.</p>
            <Link className="text-link" href="/case-studies/dfc">See the tools and design decisions →</Link>
          </article>
          <article className="related-case-card">
            <p className="eyebrow">Vatudei Travel · Keep the scope practical</p>
            <h3>Build what is needed, not everything possible.</h3>
            <p>For a walk-in-led visa and travel business, we developed a guided service navigator rather than adding unnecessary appointment scheduling. The website project remains in development; visa decisions stay with the relevant authorities.</p>
            <Link className="text-link" href="/case-studies/vatudei">See why we kept it simple →</Link>
          </article>
        </div>
        <Link className="section-link" href="/about#approach">Explore our development and delivery approach →</Link>
      </section>
      <section className="section wrap" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Yavu. Tubu. Qaqa.</p>
            <h2>
              A friend for
              <br />
              every stage.
            </h2>
          </div>
          <p>
            A strong foundation. More organised follow-up. A system built around
            your organisation. Start where you are.
          </p>
        </div>
        <ServiceJourney />
        <Link className="section-link" href="/services">
          Compare services and starting prices →
        </Link>
      </section>
      <section className="section work-band" id="work">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>
                Local businesses.
                <br />
                Thoughtful digital work.
              </h2>
            </div>
            <div className="related-service-links">
              <Link className="text-link" href="/case-studies">
                Read the case studies →
              </Link>
              <Link className="text-link" href="/our-work">
                View the full portfolio ↗
              </Link>
            </div>
          </div>
          <div id="case-studies" className="project-editorial home-editorial">
            {["tala-leka", "jad", "unravel-viti"].map((slug) => {
              const project = projects.find((project) => project.slug === slug);
              return project ? <ProjectCard key={project.slug} project={project} /> : null;
            })}
          </div>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="home-assurance-heading">
        <div className="section-heading"><div><p className="eyebrow">Beyond the launch</p><h2 id="home-assurance-heading">Built with care. Verified with evidence.</h2></div><p>We design around the business, test the work and agree how it will be maintained. A useful website should help customers and staff, not just look good.</p></div>
        <div className="detail-grid">
          <article><h3>Guided business enquiries</h3><p>Help customers explain what they need, give your team a structured request and acknowledge customers through branded email.</p><Link className="text-link" href="/services/guided-enquiries">Explore the solution and demo →</Link></article>
          <article><h3>Engineering &amp; assurance</h3><p>Secure development, practical testing, reviewed releases and ongoing maintenance within agreed scope.</p><Link className="text-link" href="/engineering-assurance">How we verify our work →</Link></article>
        </div>
      </section>
      <section className="section wrap product-summary" id="platforms">
        <div>
          <p className="eyebrow">Tokani products</p>
          <h2>
            Practical tools.
            <br />
            Real local context.
          </h2>
          <p className="lead">
            From career exploration to transport and last-mile fulfilment, our
            products and platforms begin with the same question: what would make this easier?
          </p>
          <Link className="text-link" href="/products">
            Explore products and their status ↗
          </Link>
        </div>
        <ProductExplorer />
      </section>
      <section className="about-band" id="story">
        <div className="wrap about-summary">
          <div>
            <p className="eyebrow">Tokani means friend</p>
            <h2>
              We begin with
              <br />
              the business.
            </h2>
          </div>
          <div>
            <p>
              You should not have to become a technology expert to make a good
              decision. We listen, explain the options and recommend what makes
              sense—even when that means keeping things simple.
            </p>
            <Link className="text-link" href="/about">
              Our story and how we work ↗
            </Link>
          </div>
        </div>
      </section>
      <div id="contact">
        <Cta />
      </div>
    </>
  );
}
