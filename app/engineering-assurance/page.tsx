import { TokaniIcon } from "../components/tokani-icon";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { RocketLaunchIcon } from "@phosphor-icons/react/dist/ssr/RocketLaunch";
import { WrenchIcon } from "@phosphor-icons/react/dist/ssr/Wrench";
import Link from "next/link";
import { Breadcrumbs, Cta, PageIntro } from "../components/ui";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata("Engineering & Assurance in Fiji","How Tokani approaches secure software design, automated testing, reviewed releases, vulnerability management and ongoing maintenance.","/engineering-assurance");
const steps = [
  ["Understand and design","Identify customer needs, the business workflow, scope, data sensitivity and risks before choosing technology."],
  ["Build with care","Use proportionate architecture, server-side validation, least-privilege access and protected credentials where applicable."],
  ["Test and verify","Check functionality and failure scenarios with automated tests and practical user journeys. Distinguish tested behaviour from assumptions."],
  ["Review and release","Review scoped changes, build results and applicable security findings before agreeing production release. Record unresolved risks."],
  ["Maintain and improve","Review dependencies and technical findings, prioritise corrective work, retest changes and agree ongoing support."],
];
const assuranceIcons = [MagnifyingGlassIcon, CodeIcon, ListChecksIcon, RocketLaunchIcon, WrenchIcon];
export default function EngineeringAssurance(){
  return <>
    <div className="wrap"><Breadcrumbs items={[{label:"Engineering & assurance",href:"/engineering-assurance"}]}/></div>
    <PageIntro eyebrow="Engineering & assurance · Built in Fiji" title="Built with care. Verified with evidence." description="Useful technology should also be dependable, secure and maintainable. We apply structured engineering practices proportionate to the business, the solution and the risks involved."/>
    <section className="section wrap compact-top" aria-labelledby="assurance-method"><p className="eyebrow">Our development approach</p><h2 id="assurance-method">Care throughout the software lifecycle.</h2><div className="detail-grid">{steps.map(([t,p],i)=><article key={t}><TokaniIcon icon={assuranceIcons[i]} variant="tile" tone="blue" /><h3>{t}</h3><p>{p}</p></article>)}</div></section>
    <section className="section wrap compact-top"><div className="split"><div><p className="eyebrow">Evidence, not promises</p><h2>What responsible delivery means.</h2></div><p>We distinguish automated checks, real user journeys, security scanning and production verification. No single tool proves a system is secure. Findings are investigated in context, corrective changes are reviewed and verified, and outstanding work is communicated.</p></div><div className="detail-grid"><article><h3>Security and privacy</h3><p>Apply relevant controls for protecting data, preventing unsafe input and limiting access. Review risks from third-party services and software dependencies.</p></article><article><h3>Quality and maintainability</h3><p>Keep changes focused, use reusable components where appropriate and record the decisions that support future maintenance.</p></article><article><h3>Operational care</h3><p>Agree responsibilities for monitoring, recovery, updates and support. These requirements vary with the service and its importance to the organisation.</p></article></div></section>
    <section className="wrap case-summary"><p className="eyebrow">Engineering in practice</p><h2>Unravel Viti — maintained beyond launch.</h2><p>The tourism website brings together guided enquiries, server-side validation, bot verification, branded emails and privacy-conscious analytics. Tokani has implemented automated regression checks, reviewed software dependencies, applied security remediation and verified the resulting production deployment.</p><p>These describe the implemented work and internal engineering process, not a guarantee of security, continuous monitoring or measured business outcomes.</p><Link className="text-link" href="/case-studies/unravel-viti">Explore the Unravel Viti case study →</Link><br/><Link className="text-link" href="/services/guided-enquiries">Try a guided enquiry demonstration →</Link></section>
    <section className="section wrap compact-top"><div className="notice"><h3>Standards and assurance boundaries</h3><p>Our internal engineering practices draw on recognised software quality and information security principles, including applicable ISO/IEC standards. Tokani does not claim formal ISO certification, independent conformity assessment or guaranteed protection against every threat.</p><p>Project scope, testing, acceptance criteria, ongoing maintenance and support obligations are agreed in writing. The depth of assurance should match the sensitivity and criticality of each system.</p></div></section>
    <Cta title="Let’s build something your business can depend on."/>
  </>;
}
