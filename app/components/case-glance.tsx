import Link from "next/link";
import { caseStudies } from "../lib/content";
import { clientSearchVisibility, searchVisibilityAnchor, searchVisibilitySummary } from "../lib/search-visibility";

/** The same five questions for every case study. Results appear only when a verified record exists. */
export default function CaseGlance({ slug }: { slug: string }) {
  const { requirement, problem, delivered, benefit } = caseStudies[slug].glance;
  const results = clientSearchVisibility(slug);
  return (
    <dl className="case-glance">
      <div><dt>What the business needed</dt><dd>{requirement}</dd></div>
      <div><dt>The problem</dt><dd>{problem}</dd></div>
      <div><dt>What we delivered</dt><dd>{delivered}</dd></div>
      <div><dt>The intended benefit</dt><dd>{benefit}</dd></div>
      <div>
        <dt>Results we can show</dt>
        <dd>
          {results.map((record) => (
            <Link key={record.evidenceRef} href={`#${searchVisibilityAnchor}`}>{searchVisibilitySummary(record)}</Link>
          ))}
          {results.length > 0
            ? "We have not measured sales or enquiry numbers for this project."
            : "We have not published measured business results for this project."}
        </dd>
      </div>
    </dl>
  );
}
