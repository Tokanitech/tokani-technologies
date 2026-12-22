# Search evidence register

Every search result shown on the Tokani website needs a row here and a matching record in `app/lib/search-visibility.ts`. `npm test` checks that the two agree.

This repository is public. Record only results that are approved for publication. Keep raw results, screenshots, analytics exports and observations that are not approved in the private project files.

| Ref | Client | Domain | Search | Engine and result | Observed | Verified | Conditions | Evidence | Reviewer | Publication | Next review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E01 | JAD Travel | jadtravelfiji.com | Corporate travel management Fiji | Google organic | Page 1 in 4 of 4 checks: 7, 8, 7, 7 | 2026-12-22 | Suva, signed out, 2 desktop and 2 mobile, third-party results service | Private project files: d04, m04, k4-suva-d-2, k4-suva-m-2 | Prepared by Claude, claim approved by Desmond | Published, approved 2026-12-22 | 2027-01-21 |
| E02 | JAD Travel | jadtravelfiji.com | Corporate travel management Fiji | Google AI Overview | Named and linked in 4 of 4 checks | 2026-12-22 | As E01 | As E01 | As E01 | Published, approved 2026-12-22 | 2027-01-21 |
| E06 | Macquarie Travelworld | macquarietravelfiji.com | Corporate travel management Fiji | Google organic | Page 1 in 4 of 4 checks: 3, 6, 6, 6 | 2026-12-22 | As E01 | As E01 | As E01 | Published, approved 2026-12-22 | 2027-01-21 |
| E07 | Macquarie Travelworld | macquarietravelfiji.com | Corporate travel management Fiji | Google AI Overview | Named and linked in 4 of 4 checks | 2026-12-22 | As E01 | As E01 | As E01 | Published, approved 2026-12-22 | 2027-01-21 |

The order of positions follows the order of the evidence references. The publication column records the date the product owner approved the production release.

## Proposed monthly review

Nothing is scheduled and no paid service is attached. The product owner decides who runs this and when.

1. Before the next review date, repeat each search signed out, set to Suva, at least twice on desktop and twice on mobile.
2. Save the raw results in the private project files. Count organic results only, and record AI Overviews separately.
3. If every check still qualifies, update the date, positions, pages and review date here and in `app/lib/search-visibility.ts`. The review date is 30 days after the check.
4. If a check no longer qualifies, leave the record as it is. The site labels it "Past result" with its original date once the review date passes. To relabel sooner, bring the review date forward.
5. If a claim was wrong or a client withdraws consent, set `publication` to `withdrawn`. It disappears everywhere on the next deployment.

The home, Our Work and case study pages rebuild daily, so a result turns into a past result without a deployment. The first visitor after the daily limit may still see the earlier label once while the page rebuilds.
