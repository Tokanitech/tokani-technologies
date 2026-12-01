import ContactForm from "../../../contact-form";
import { Breadcrumbs, PageIntro } from "../../../components/ui";
import { pageMetadata } from "../../../lib/seo";
import { simulatorEnquiryPath } from "../../../lib/simulator-enquiry";

export const metadata = pageMetadata(
  "Request Logistics Simulator Access",
  "Request access to Tokani’s Logistics & Fulfilment Simulator, arrange a walkthrough, or ask about the system for your delivery operation.",
  simulatorEnquiryPath,
);

export default function SimulatorEnquiry() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[
          { label: "Products", href: "/products" },
          { label: "Logistics & Fulfilment", href: "/products/logistics-fulfilment" },
          { label: "Request Simulator access", href: simulatorEnquiryPath },
        ]} />
      </div>
      <PageIntro
        eyebrow="Logistics & Fulfilment Management System"
        title="Request Simulator access"
        description="Tell us about your company and what you’d like to try. You can request access for your team, arrange a walkthrough or ask about the system."
      />
      <section className="section wrap contact-grid compact-top" aria-labelledby="simulator-next">
        <div>
          <h2 id="simulator-next">What happens next?</h2>
          <p>Tokani reviews your request and follows up to arrange access, a walkthrough or an answer to your question.</p>
          <p className="muted">Describe your workflow using examples. Keep customer names, addresses and live order details out of your enquiry.</p>
        </div>
        <ContactForm simulator />
      </section>
    </>
  );
}
