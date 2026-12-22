import ContactForm from "../../../contact-form";
import AvailabilityLabel from "../../../components/availability-label";
import { Breadcrumbs, PageIntro } from "../../../components/ui";
import { pageMetadata } from "../../../lib/seo";
import { simulatorEnquiryPath } from "../../../lib/simulator-enquiry";

export const metadata = pageMetadata(
  "Request MaiDelivery Simulator Access",
  "Request access to Tokani’s MaiDelivery demonstration environment, arrange a walkthrough, or ask about the system for your delivery operation.",
  simulatorEnquiryPath,
);

export default function SimulatorEnquiry() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[
          { label: "Products", href: "/products" },
          { label: "MaiDelivery", href: "/products/logistics-fulfilment" },
          { label: "Request Simulator access", href: simulatorEnquiryPath },
        ]} />
      </div>
      <PageIntro
        eyebrow="MaiDelivery · Logistics & fulfilment"
        title="Request Simulator access"
        description="Tell us about your company and what you’d like to try. You can request access for your team, arrange a walkthrough or ask about the system."
      >
        <p><AvailabilityLabel product="maidelivery" /></p>
      </PageIntro>
      <section className="section wrap contact-grid compact-top" aria-labelledby="simulator-next">
        <div>
          <h2 id="simulator-next">What happens next?</h2>
          <p>Tokani reviews your request and follows up about access, a walkthrough or your question, subject to availability. The Simulator is a demonstration with fictional deliveries. Asking for access is not an order.</p>
          <p className="muted">Describe your workflow using examples. Keep customer names, addresses and live order details out of your enquiry.</p>
        </div>
        <ContactForm simulator />
      </section>
    </>
  );
}
