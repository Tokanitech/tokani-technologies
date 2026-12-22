import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  clientSearchVisibility,
  searchVisibilityRecords,
  searchVisibilityState,
  searchVisibilitySummary,
  verificationLabel,
  type SearchVisibilityRecord,
} from "../app/lib/search-visibility.ts";
import { caseStudies } from "../app/lib/content.ts";

const checkedOn = new Date("2026-12-22T03:00:00Z");
const [valid] = searchVisibilityRecords;
const change = (fields: Partial<SearchVisibilityRecord>) => ({ ...valid, ...fields });
const state = (fields: Partial<SearchVisibilityRecord>, now = checkedOn) => searchVisibilityState(change(fields), now);

test("every published record is complete, has a case study and matches the evidence register", () => {
  const register = readFileSync(new URL("../docs/seo-evidence-register.md", import.meta.url), "utf8");
  assert.equal(new Set(searchVisibilityRecords.map((r) => r.evidenceRef)).size, searchVisibilityRecords.length);
  for (const record of searchVisibilityRecords) {
    assert.equal(searchVisibilityState(record, checkedOn), "current", record.evidenceRef);
    assert.equal(record.caseStudy, `/case-studies/${record.client}`);
    assert.ok(caseStudies[record.client], record.client);
    assert.equal(record.landingPages.reduce((sum, page) => sum + page.checks, 0), record.checks.total);
    const row = register.split("\n").find((line) => line.startsWith(`| ${record.evidenceRef} |`));
    assert.ok(row, `${record.evidenceRef} missing from the register`);
    for (const value of [record.query, record.verifiedOn, record.reviewDue, caseStudies[record.client].name, ...(record.positions ? [record.positions.join(", ")] : [])]) {
      assert.ok(row.includes(value), `${record.evidenceRef} register row is missing ${value}`);
    }
  }
});

test("unverified, unapproved or withdrawn results are never shown", () => {
  assert.equal(state({ verification: "unverified" }), "hidden");
  assert.equal(state({ publication: "draft" }), "hidden");
  assert.equal(state({ publication: "withdrawn" }), "hidden");
});

test("missing or malformed evidence hides the result", () => {
  for (const fields of [
    { evidenceRef: " " }, { query: "" }, { landingPages: [] }, { devices: [] },
    { verifiedOn: "" }, { verifiedOn: "2026-02-30" }, { reviewDue: "soon" }, { reviewDue: "2026-12-01" },
    { verifiedOn: "2026-12-23" }, { positions: undefined }, { positions: [7, 8] }, { checks: { total: 0, qualifying: 0 } },
  ]) assert.equal(state(fields), "hidden", JSON.stringify(fields));
});

test("a badge needs a qualifying position in every check", () => {
  assert.equal(state({ positions: [7, 8, 7, 11] }), "hidden");
  assert.equal(state({ checks: { total: 4, qualifying: 3 } }), "hidden");
  assert.equal(state({ achievement: "top-3-organic" }), "hidden");
  assert.equal(state({ achievement: "top-3-organic", positions: [3, 1, 2, 3] }), "current");
});

test("results become history after the review date in Fiji, and keep their original date", () => {
  assert.equal(state({}, new Date("2027-01-21T11:59:00Z")), "current");
  assert.equal(state({}, new Date("2027-01-21T12:00:00Z")), "historical");
  // A later review date cannot stretch the 30 days.
  assert.equal(state({ reviewDue: "2027-06-01" }, new Date("2027-02-01T00:00:00Z")), "historical");
  assert.equal(verificationLabel(valid, "current"), "Verified December 2026");
  assert.equal(verificationLabel(valid, "historical"), "Past result, checked December 2026");
  assert.match(searchVisibilitySummary(valid, new Date("2027-03-01T00:00:00Z")), /Past result, checked December 2026$/);
});

test("each client only receives its own publishable results", () => {
  assert.deepEqual(clientSearchVisibility("jad", checkedOn).map((r) => r.evidenceRef), ["E01", "E02"]);
  assert.deepEqual(clientSearchVisibility("macquarie", checkedOn).map((r) => r.evidenceRef), ["E06", "E07"]);
  assert.deepEqual(clientSearchVisibility("dfc", checkedOn), []);
  assert.deepEqual(clientSearchVisibility("jad", checkedOn, [change({ publication: "draft" })]), []);
});
