import { TokaniIcon } from "./tokani-icon";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import Link from "next/link";
import { ProjectImage } from "./ui";
import { caseStudies, projects } from "../lib/content";
import { clientSearchVisibility, searchVisibilitySummary } from "../lib/search-visibility";
import { SearchVisibilityBadge } from "./search-visibility";
export default function ProjectCard({
  project,
  showHighlights = false,
}: {
  project: (typeof projects)[number];
  showHighlights?: boolean;
}) {
  const result = showHighlights ? clientSearchVisibility(project.slug)[0] : undefined;
  const need = showHighlights ? caseStudies[project.slug]?.glance.requirement : undefined;
  return (
    <article className={`project-card${result ? " has-search-badge" : ""}`}>
      <Link
        href={project.href}
        target={project.external ? "_blank" : undefined}
        rel={project.external ? "noreferrer" : undefined}
        aria-label={`${project.label}: ${project.name}${project.external ? " (opens in a new tab)" : ""}${result ? `. ${searchVisibilitySummary(result)}` : ""}`}
      >
        <ProjectImage
          src={project.image}
          alt={project.slug === "tala-leka" ? "Tala Leka operations dashboard — simulation data" : `${project.name} website project`}
        />
        <div className="project-meta">
          <span className="eyebrow">{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        {result && <SearchVisibilityBadge record={result} />}
        {need ? (
          <div className="project-brief">
            <p><strong>What the business needed</strong>{need}</p>
            <p><strong>What we built</strong>{project.description}</p>
          </div>
        ) : <p>{project.description}</p>}
        {showHighlights && (
          <ul className="project-highlights" role="list">
            {project.highlights.map(({ feature, benefit }) => (
              <li key={feature}><TokaniIcon icon={CheckCircleIcon} tone="blue" size={16} /><strong>{feature}.</strong> {benefit}</li>
            ))}
          </ul>
        )}
        <span className="text-link">
          {project.label} <span aria-hidden="true">↗</span>
        </span>
      </Link>
    </article>
  );
}
