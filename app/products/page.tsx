import Link from "next/link";
import ConnectedStory from "../components/connected-story";
import QuoteIllustration from "../components/quote-illustration";
import { Breadcrumbs, Cta, PageIntro, ProjectImage } from "../components/ui";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Tokani Products — Practical Tools for Fiji",
  "Explore logistics and fulfilment management software, Tokani Careers, Quote My Job and TravelOps. See public tools, client deployments and products in development.",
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
        description="Our products and platforms tackle specific problems in Fiji. We distinguish public tools, client deployments and products in development, so you know what to expect."
      />
      <section className="section wrap compact-top">
        <article className="product-feature product-showcase" id="logistics-fulfilment">
          <div className="logistics-overview">
            <div>
              <span className="status">Business platform · Controlled rollout</span>
              <h2>Logistics &amp; Fulfilment Management System</h2>
              <p className="lead">Every order channel. One delivery operation.</p>
              <p>
                A last-mile delivery management platform for businesses that need
                to organise, dispatch, track and document deliveries, whether they
                operate their own fleet or fulfil orders for multiple merchants.
              </p>
              <p>
                Orders can be registered from online stores, phone calls, emails,
                social media, messaging apps or in-store sales. An e-commerce
                website is not required.
              </p>
              <Link className="button" href="/products/logistics-fulfilment">
                Explore features and benefits ↗
              </Link>
            </div>
            <div>
              <div className="two-col">
                <div>
                  <h3>Delivery businesses</h3>
                  <p>Manage merchant accounts, delivery assignments, drivers, exceptions and reconciliation.</p>
                </div>
                <div>
                  <h3>Retailers &amp; other businesses</h3>
                  <p>Register orders, follow delivery outcomes and access delivery evidence and statements.</p>
                </div>
              </div>
              <p className="muted">Orders are registered through structured intake. Direct integration with third-party sales channels is not implied and would require separate scoping.</p>
              <p><strong>Offline driver mode.</strong> In Simulator testing, drivers can prepare deliveries before leaving coverage and save proof of delivery on rural routes until they reconnect.</p>
            </div>
          </div>
          <div className="product-showcase-visuals">
            <ConnectedStory centre="Intake" caption="Different channels · One structured intake" items={["Online stores","Phone calls","Email","Social media","Messaging apps","In-store sales"].map(name=>({name,detail:"Register the order through structured intake, then manage it in the same delivery workflow."}))} />
            <div className="logistics-channel-flow" aria-label="Order channels feed a common delivery management workflow">
              <p className="eyebrow">Orders from any channel</p>
              <div className="logistics-channels">
                {["Online stores", "Phone calls", "Email", "Social media", "Messaging apps", "In-store sales"].map(channel => <span key={channel}>{channel}</span>)}
              </div>
              <span className="logistics-flow-arrow" aria-hidden="true">↓</span>
              <strong className="logistics-intake">Structured order intake</strong>
              <span className="logistics-flow-arrow" aria-hidden="true">↓</span>
              <ol className="logistics-flow-steps">
                {["Dispatch & driver assignment", "Collection & last-mile delivery", "Digital proof of delivery", "Reporting & reconciliation"].map(step => <li key={step}>{step}</li>)}
              </ol>
            </div>
          </div>
        </article>
        <article className="product-feature travelops-feature" id="travelops">
          <div>
            <span className="status">In development</span>
            <h2>TravelOps</h2>
            <p className="lead">Bring the transport workflow together.</p>
            <p>
              A product being developed around transport requests, bookings,
              scheduling, dispatch and completion records.
            </p>
            <div className="two-col">
              <div>
                <h3>For Operators</h3>
                <p>Transfers, corporate transport and tours.</p>
              </div>
              <div>
                <h3>For Organisations</h3>
                <p>
                  Internal transport requests, approvals and fleet coordination.
                </p>
              </div>
            </div>
            <p className="muted">
              Development scope is not a promise that every feature is ready.
              Contact us to discuss your workflow and the current stage of the
              product.
            </p>
            <Link className="button" href="/contact">
              Discuss TravelOps ↗
            </Link>
          </div>
          <div
            className="workflow-visual"
            aria-label="TravelOps planned workflow"
          >
            <p className="eyebrow">The operational journey</p>
            {[
              "Request & booking",
              "Schedule & dispatch",
              "Driver & vehicle",
              "Completion & reporting",
            ].map((t, i) => (
              <div key={t}>
                <span>0{i + 1}</span>
                <strong>{t}</strong>
              </div>
            ))}
            <small>Product direction · In development</small>
          </div>
        </article>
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
        <article className="product-feature product-showcase">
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
