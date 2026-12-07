import Link from "next/link";
import ConnectedStory from "../components/connected-story";
import QuoteIllustration from "../components/quote-illustration";
import { Breadcrumbs, Cta, PageIntro, ProjectImage } from "../components/ui";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Tokani Products — Practical Tools for Fiji",
  "Explore logistics and fulfilment management software, Tokani Careers, Quote My Job, Afterglow and TravelOps. See public tools, client deployments and products in development.",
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
                A white-label last-mile delivery platform for businesses that need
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
              <p><strong>Rural dispatch.</strong> Group eligible Standard orders by village or district before releasing them. Premium orders follow a separate dispatch path.</p>
              <p><strong>Offline driver mode.</strong> In Simulator testing, drivers can prepare deliveries before leaving coverage and save proof of delivery on rural routes until they reconnect.</p>
              <Link className="text-link" href="/products/logistics-fulfilment#simulator">Explore Simulator access</Link>
            </div>
          </div>
          <div className="product-showcase-visuals">
            <ConnectedStory centre="Intake" caption="Different channels · One structured intake" items={["Online stores","Phone calls","Email","Social media","Messaging apps","In-store sales"].map(name=>({name,detail:"Register the order through structured intake, then manage it in the same delivery workflow."}))} />
            <ConnectedStory
              centre="Delivery"
              caption="Four stages · One delivery workflow"
              items={[
                {
                  name: "Dispatch & driver assignment",
                  detail: "Organise orders into delivery runs and assign them to drivers.",
                },
                {
                  name: "Collection & last-mile delivery",
                  detail: "Drivers collect the goods and record the delivery outcome.",
                },
                {
                  name: "Digital proof of delivery",
                  detail: "Capture delivery evidence such as photos and recipient signatures where required.",
                },
                {
                  name: "Reporting & reconciliation",
                  detail: "Review delivery records, reconcile runs and prepare merchant statements.",
                },
              ]}
            />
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
        <article className="product-feature" id="afterglow">
          <div className="workflow-visual" aria-label="Afterglow audio visualisation concept">
            <p className="eyebrow">Sound into visuals</p>
            {["Microphone audio","Audio analysis","Reactive visual effects"].map((step,i)=><div key={step}><span>0{i+1}</span><strong>{step}</strong></div>)}
            <small>Experimental product · Device and microphone support varies</small>
          </div>
          <div><span className="status">Experimental web app</span><h2>Afterglow</h2><p className="lead">See your music differently.</p><p>A browser-based audio visualiser that uses microphone input to generate reactive visual effects for music and ambient sound.</p><p className="muted">Microphone permission is required. Audio responsiveness varies by device and browser.</p><a className="text-link" href="https://afterglow.tokani.com.fj" target="_blank" rel="noreferrer">Try Afterglow ↗<span className="sr-only"> (opens in a new tab)</span></a></div>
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
