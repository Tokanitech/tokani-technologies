import Link from "next/link";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { ChartLineUpIcon } from "@phosphor-icons/react/dist/ssr/ChartLineUp";
import { TokaniIcon } from "./tokani-icon";
import {
  achievementLabels,
  clientSearchVisibility,
  searchVisibilityAnchor,
  searchVisibilityState,
  verificationLabel,
  verifiedDay,
  type SearchVisibilityRecord,
} from "../lib/search-visibility";
import { searchVisibilityStories, type SearchVisibilityStory } from "../lib/search-visibility-stories";
import styles from "./search-visibility.module.css";

/** A dated search result. Renders nothing unless the record is verified, approved and complete. */
export function SearchVisibilityBadge({ record, href }: { record: SearchVisibilityRecord; href?: string }) {
  const state = searchVisibilityState(record);
  if (state === "hidden") return null;
  const { title, detail } = achievementLabels[record.achievement];
  const ai = record.achievement === "ai-overview";
  const content = (
    <>
      <span className={styles.icon}>
        <TokaniIcon icon={ai ? MagnifyingGlassIcon : ChartLineUpIcon} size={20} />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}<span className="sr-only">. </span></span>
        <span className={styles.detail}>{ai ? detail : record.query}<span className="sr-only">. </span></span>
        <span className={styles.date}>{verificationLabel(record, state)}</span>
      </span>
    </>
  );
  const attributes = { "data-search-badge": record.evidenceRef, "data-state": state };
  return href ? (
    <Link className={`${styles.badge} ${styles.link}`} href={href} {...attributes}>{content}</Link>
  ) : (
    <span className={styles.badge} {...attributes}>{content}</span>
  );
}

export function SearchVisibilityBadges({ client }: { client: string }) {
  const records = clientSearchVisibility(client);
  if (!records.length) return null;
  return (
    <ul className={styles.badges} role="list" aria-label="Search results for this website">
      {records.map((record) => (
        <li key={record.evidenceRef}>
          <SearchVisibilityBadge record={record} href={`${record.caseStudy}#${searchVisibilityAnchor}`} />
        </li>
      ))}
    </ul>
  );
}

function StoryBlock({ heading, paragraphs, items }: SearchVisibilityStory["before"][number]) {
  return (
    <div className={styles.block}>
      <h3>{heading}</h3>
      <div>
        {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {items && (
          <dl className={styles.items}>
            {items.map(([term, description]) => (
              <div key={term}><dt>{term}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

const inWords = (values: string[]) =>
  values.length > 1 ? `${values.slice(0, -1).join(", ")} and ${values.at(-1)}` : values[0];

function ResultsPanel({ records, name }: { records: SearchVisibilityRecord[]; name: string }) {
  const [first] = records;
  return (
    <div className={styles.panel}>
      <h3>Search visibility results</h3>
      <p>Recorded on <time dateTime={first.verifiedOn}>{verifiedDay(first)}</time>.</p>
      <dl className={styles.results}>
        <div><dt>Search</dt><dd>“{first.query}”</dd></div>
        {records.map((record) => {
          const { total, qualifying } = record.checks;
          return record.positions ? (
            <div key={record.evidenceRef}>
              <dt>{record.searchEngine} organic results</dt>
              <dd>
                {record.achievement === "top-3-organic" ? "Top 3" : "Page 1"} in {qualifying} of {total} checks,
                at positions {inWords([...record.positions].sort((a, b) => a - b).map(String))}
              </dd>
            </div>
          ) : (
            <div key={record.evidenceRef}>
              <dt>Google AI Overview</dt>
              <dd>{name} named, with a link to its website, in {qualifying} of {total} checks</dd>
            </div>
          );
        })}
        <div>
          <dt>Page Google listed</dt>
          <dd>
            <ul role="list">
              {first.landingPages.map((page) => (
                <li key={page.url}>
                  <a href={page.url} target="_blank" rel="noreferrer">{page.label}<span className="sr-only"> (opens in a new tab)</span></a>,
                  in {page.checks} of {first.checks.total} checks
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div><dt>Location and devices</dt><dd>{first.location}, on {inWords(first.devices)}</dd></div>
      </dl>
      <details>
        <summary>How this was measured</summary>
        <ul>
          <li>Tokani ran the search {first.checks.total} times on one day, split between desktop and mobile. The results came through a third-party search results service, set to {first.location} and not signed in to a Google account.</li>
          <li>Positions count organic results only. Advertisements, map listings and AI Overviews are not counted as rankings.</li>
          <li>An AI Overview is a summary Google writes for some searches. We recorded whether it named the business and linked to its website.</li>
          <li>We have no comparable results from before this work, so we make no before-and-after claim. We also cannot say which change led to a result.</li>
          <li>A result is shown as current for up to 30 days. After that it is labelled as a past result until it is checked again.</li>
          <li>These are Tokani’s own checks. Google does not endorse or certify this work.</li>
        </ul>
      </details>
      <p className={styles.disclosure}>
        Search visibility was assessed on the stated verification date. Rankings may vary by location, device and search conditions.
      </p>
    </div>
  );
}

/** The detailed account behind a client's badges. Renders nothing without publishable results. */
export function SearchVisibilitySection({ client, name }: { client: string; name: string }) {
  const records = clientSearchVisibility(client);
  const story = searchVisibilityStories[client];
  if (!records.length || !story) return null;
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby={searchVisibilityAnchor}>
      <h2 id={searchVisibilityAnchor}>{story.title}</h2>
      {story.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {story.before.map((block) => <StoryBlock key={block.heading} {...block} />)}
      <ResultsPanel records={records} name={name} />
      {story.after.map((block) => <StoryBlock key={block.heading} {...block} />)}
    </section>
  );
}
