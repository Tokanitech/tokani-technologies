import Link from "next/link";
import GuidedEnquiryDemo from "../../components/guided-enquiry-demo";
import { Breadcrumbs, Cta, JsonLd, PageIntro } from "../../components/ui";
import { pageMetadata, siteUrl } from "../../lib/seo";
export const metadata = pageMetadata("Guided Enquiry & Lead Solutions in Fiji","Custom guided enquiry systems for Fiji businesses: relevant customer questions, structured email requests, branded acknowledgements and enquiry analytics.","/services/guided-enquiries");
const benefits = [
  ["Better-prepared requests","Ask relevant questions upfront to reduce unnecessary follow-up and help staff prepare quotations."],
  ["A professional customer experience","Give customers a clear journey, a review step and a branded acknowledgement with a record of what they asked for."],
  ["Marketing insight","Measure aggregate views, starts, accepted enquiries and failure categories. Share service-specific links in social media, messaging and email campaigns."],
  ["Keep your existing workflow","Send structured requests into business email instead of requiring a new CRM from day one."],
  ["Protect the enquiry process","Scope server-side checks, bot protection, duplicate-send safeguards and clear failure handling around the business."],
  ["Room to grow","Add agreed CRM records, follow-up workflows or quotation integrations as business needs develop."],
];
const industries = [
  ["Travel and tourism","Dates, passengers, destination, accommodation and special arrangements."],
  ["Construction and trades","Job scope, project location, preferred timing and budget range."],
  ["Transport and logistics","Pickup, destination, cargo, quantities and schedule."],
  ["Hotels and event venues","Event type, dates, guests, catering and accommodation."],
  ["Professional services","Type of assistance, background and preferred consultation times."],
];
export default function GuidedEnquiries() {
  return <>
    <div className="wrap"><Breadcrumbs items={[{label:"Services",href:"/services"},{label:"Guided enquiries",href:"/services/guided-enquiries"}]}/></div>
    <PageIntro eyebrow="Custom enquiry solutions · Built in Fiji" title="Turn website visitors into meaningful business enquiries." description="More than a contact form. A customer journey designed around your services and the way your team works."><div className="actions"><a className="button" href="#demo">Try the demonstration ↓</a><Link className="text-link" href="/case-studies/unravel-viti">See the Unravel Viti case study ↗</Link></div></PageIntro>
    <section className="section wrap compact-top" aria-labelledby="enquiry-concept-heading">
      <div className="split"><div><p className="eyebrow">The business problem</p><h2 id="enquiry-concept-heading">Less back-and-forth. More useful information.</h2></div><p>A generic contact form often leaves staff asking for missing details. Tokani designs service-specific questions and a guided journey so customers can explain what they need and staff can respond with the right context. The questions and routing are agreed with your business.</p></div>
      <div className="detail-grid"><article><h3>A traditional message</h3><p>“How much is a transfer?” Staff still need to ask about the pickup, destination, date, group and luggage.</p></article><article><h3>A guided request</h3><p>A sample request for Nadi to Suva, four passengers, three bags and a preferred date gives the team a useful starting point. The customer can leave undecided optional details blank.</p></article></div>
    </section>
    <section id="demo" className="section wrap compact-top" aria-labelledby="demo-heading"><p className="eyebrow">Experience the concept</p><h2 id="demo-heading">See how a guided enquiry works.</h2><p>Explore fixed sample requests for transport, tourism, trades and events. The last step shows both sides of the email workflow. Adaptations are illustrative, not deployed client products.</p><GuidedEnquiryDemo/></section>
    <section className="section wrap compact-top" aria-labelledby="flow-heading"><p className="eyebrow">The connected workflow</p><h2 id="flow-heading">From enquiry to a useful conversation.</h2><ol className="process-grid">{[
      ["Discover","Select the service or arrive through a service-specific link."],["Plan","Answer relevant questions and review the request."],["Connect","Submit through protected server-side processing; the business receives a structured notification."],["Follow up","After provider acceptance, the system attempts a branded acknowledgement. Staff review requirements and confirm arrangements directly."]
    ].map(([t,p],i)=><li key={t}><span className="step-number">0{i+1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol><p className="notice">An accepted request means the email provider accepted the business notification. It is not guaranteed inbox delivery, a confirmed booking, payment or revenue. Failure handling and delivery monitoring depend on the agreed implementation.</p></section>
    <section className="section wrap compact-top" aria-labelledby="benefit-heading"><p className="eyebrow">Business benefits</p><h2 id="benefit-heading">A website that supports your sales process.</h2><div className="detail-grid">{benefits.map(([t,p])=><article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div><p>These are intended benefits. Time savings, conversions and revenue improvements depend on customer demand, staffing and follow-up; we do not promise unmeasured gains.</p></section>
    <section className="section wrap compact-top" aria-labelledby="industry-heading"><p className="eyebrow">Adapted to your industry</p><h2 id="industry-heading">Different businesses. Different questions.</h2><div className="detail-grid">{industries.map(([t,p])=><article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div></section>
    <section className="section wrap compact-top" aria-labelledby="stages-heading"><p className="eyebrow">Yavu · Tubu · Qaqa</p><h2 id="stages-heading">Start with what your business needs.</h2><div className="detail-grid"><article><h3>Yavu — Foundation</h3><p>A website with an agreed guided enquiry and email workflow.</p><Link className="text-link" href="/services/website-development">Website services →</Link></article><article><h3>Tubu — Growth</h3><p>Potential extension into CRM lead records, follow-up and reporting.</p><Link className="text-link" href="/services/crm-workflows">CRM &amp; workflows →</Link></article><article><h3>Qaqa — Advanced systems</h3><p>Potential custom enquiry-to-quotation workflows and integrations.</p><Link className="text-link" href="/services/custom-systems">Custom systems →</Link></article></div><p className="notice">Advanced enquiry functionality, CRM integrations, hosting, support and renewals are scoped and quoted separately where applicable. The existing foundation-package prices and inclusions remain unchanged. Tubu and Qaqa are potential extensions, not functionality already deployed within Unravel’s website.</p></section>
    <section className="wrap case-summary"><p className="eyebrow">Developed in practice</p><h2>Unravel Viti</h2><p>Tokani developed a four-stage Discover, Plan, Connect and Review journey for Unravel’s tours and transport. It connects the existing reservations email with branded acknowledgements, security safeguards and privacy-conscious enquiry measurement.</p><Link className="text-link" href="/case-studies/unravel-viti">Read the case study →</Link><br/><Link className="text-link" href="/engineering-assurance">How we test and maintain our work →</Link></section>
    <JsonLd data={{"@context":"https://schema.org","@type":"Service",name:"Guided enquiry solutions",description:"Custom guided customer enquiry systems with structured business notifications and agreed integrations.",url:siteUrl+"/services/guided-enquiries",provider:{"@id":siteUrl+"/#organisation"},areaServed:{"@type":"Country",name:"Fiji"}}}/>
    <Cta title="What would make your customer enquiries easier?"/>
  </>;
}
