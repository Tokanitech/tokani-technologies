import Link from "next/link";
import BusinessProducts from "./business-products";
import QuoteIllustration from "../components/quote-illustration";
import { Breadcrumbs, Cta, PageIntro, ProjectImage } from "../components/ui";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Tokani Products — Practical Tools for Fiji",
  "Explore MaiRez reservations, MaiRun transport, MaiDelivery fulfilment, MaiFleet fleet operations and the MaiFinance concept, alongside Tokani’s public tools.",
  "/products",
);
export default function Products() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Products", href: "/products" }]} />
      </div>
      <PageIntro
        eyebrow="Built around local needs"
        title="Useful tools. Room to grow."
        description="We design practical software for businesses and communities in Fiji and the Pacific. Explore our operational product directions and publicly available tools, with clear availability for each."
      />
      <section className="section wrap compact-top">
        <BusinessProducts />
        <div className="section-heading"><div><h2>Public tools</h2></div><p>Tools available directly to students, families and small businesses.</p></div>
        <article className="product-feature" id="careers">
          <ProjectImage
            src="/portfolio/portfolio-careers.jpg"
            alt="Tokani Careers interface"
          />
          <div>
            <span className="status">Public platform</span>
            <h2>Tokani Careers</h2>
            <p>
              A free Fiji-focused tool for exploring subjects, interests,
              careers and study pathways. Designed to help students, parents and
              teachers start a more informed conversation.
            </p>
            <p className="muted">
              Programme availability and admission requirements should be
              checked with the relevant institution. This is guidance, not an
              admission decision.
            </p>
            <a
              className="text-link"
              href="https://careers.tokani.com.fj"
              target="_blank"
              rel="noreferrer"
            >
              Explore Tokani Careers ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
        <article className="product-feature product-showcase" id="quote-my-job">
          <div className="quote-overview">
            <span className="status">Public tool</span>
            <h2>Quote My Job</h2>
            <p>
              A practical job-costing and pricing tool for builders and
              tradespeople. Bring the cost of a job into one calculation before
              deciding what to charge.
            </p>
            <p className="muted">
              Results depend on the figures you enter. Check your costs and
              commercial assumptions before issuing a quote.
            </p>
            <a
              className="text-link"
              href="https://quotemyjob.tokani.com.fj"
              target="_blank"
              rel="noreferrer"
            >
              Explore Quote My Job ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="product-showcase-visuals">
            <ProjectImage
              src="/portfolio/portfolio-quote-my-job.svg"
              alt="Quote My Job costing tool"
            />
            <QuoteIllustration />
          </div>
        </article>
        <aside className="notice">
          <h3>Demonstrations are labelled separately.</h3>
          <p>
            The FNU Programme Finder is a Tokani demonstration, not an official
            FNU platform. See our portfolio for its current context.
          </p>
          <Link href="/our-work" className="text-link">
            View our work →
          </Link>
        </aside>
      </section>
      <Cta />
    </>
  );
}
