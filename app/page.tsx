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
  "Websites, CRM and custom business systems for Fiji businesses. Meet Tokani Technologies, explore our work and find a practical place to start.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="home-hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Built in Fiji · Your friend in technology</p>
          <h1>
            Websites and
            <br />
            <span>business systems</span> for Fiji businesses.
          </h1>
          <p className="lead">
            Good technology. Built around you.
          </p>
          <p className="hero-description">
            Websites, CRM and practical systems for the way you work.
            Start with what your business needs today.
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
        <div className="wrap about-summary" id="approach">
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
