# Guided Enquiries: commercial positioning and interactive demonstration, 22 December 2026

Scope: `/services/guided-enquiries`, the reference to it on `/services` and on the three service pages, one privacy sentence and the tests. No change to URLs, prices, the contact form, email, security headers, hosting or dependencies. The homepage is unchanged. Baseline: `main` at `a015021` (PR #41). **Not merged or released. Release needs explicit Product Owner approval.**

## A. Commercial assessment

| Finding on the baseline page | Response |
|---|---|
| The opening described how the feature works, with an abstract panel beside it. | Opens with the outcome, "Better enquiries. Less back-and-forth.", and a four-step picture of an enquiry becoming a follow-up. |
| The demonstration walked through fixed sample answers. Visitors could not answer anything. | Five industries with real choices. Questions change with the answers, and both emails are built from the visitor's own choices. |
| Similar benefits were repeated across nine sections. | Five sections and a short FAQ. |
| The demonstration started far down the page (1,785px at phone width). | It starts at 1,072px on a phone and 860px on a desktop. |
| Little client evidence. | Unravel Viti is shown from the customer's side and the team's side, with JAD Travel as a second example. |
| Every link to the page used feature wording. | `/services` and each service page now give a reason that fits that service. |

Reference sites (Typeform, Jotform, HubSpot, Zoho, Nielsen Norman Group) informed general principles only: lead with the outcome, ask only relevant questions, put the branching question first, one column, clear progress, errors beside the field. No design, wording, asset or performance claim was copied.

## B. Implementation

**Page:** hero, demonstration, "From a message to a useful request.", "Built around your business.", "Make your website work harder.", FAQ, closing message.

**Demonstration:** three question groups and a review for each industry. It supports Back, Continue, Change from the review, Start again and switching industry.

| File | Purpose |
|---|---|
| `app/lib/guided-enquiry-demo/scenarios.ts` | Industries, questions and rules, as data |
| `app/lib/guided-enquiry-demo/engine.ts` | Pure functions that apply the rules |
| `app/lib/guided-enquiry-demo/tracking.ts` | Decides which analytics events to record, once each |
| `app/components/guided-enquiry-demo.tsx`, `.module.css` | The interface |
| `app/components/guided-enquiry-previews.tsx` | Customer, team and CRM previews |

**Conditional questions**

| Industry | Question added | When |
|---|---|---|
| Tours and activities | Private or shared | Any experience except Private tour |
| | Children's ages | One or more children |
| | Pickup from | Transfers wanted |
| Travel agencies | Group size, group requirement | Group travel |
| | Travellers | Any other type of travel |
| | Number of stops | Multi-destination trip |
| | Accommodation | Complete travel package |
| Transport services | Arrival or departure | Airport transfer |
| | How often | Staff or scheduled transport |
| | Return timing | Return journey |
| Trades and construction | Existing problem | Repair |
| | Site access | Commercial property |
| Hotels and events | Venue, whether rooms are needed | Any occasion except Group accommodation |
| | Meal service | Catering needed |
| | Estimated rooms | Rooms needed, or Group accommodation |

After every answer the engine keeps only answers that belong to a visible question and are still valid. An answer to a hidden question is discarded, so it cannot reach the review or previews and does not come back later. If an edit opens a question in another group, the visitor is taken there before returning to the review.

To add an industry, add a scenario to `scenarios.ts` and an icon in `guided-enquiry-demo.tsx`. The tests check that every rule is valid and that every path can be completed.

**Contact links** go to `/contact` with no parameters. See "Phase 2 recommendation".

**Search:** the canonical URL, sitemap, robots, breadcrumbs and single H1 are kept. The title and description are updated. The structured data describes a custom service, with no price, rating or review.

## C. Visual evidence

In `docs/evidence/guided-enquiries-20261222/`:

- `before-` and `after-guided-enquiries-` at 390, 768 and 1440px, and `before-` and `after-services-` at 390 and 1440px
- `demo-<industry>-questions-1440` with a conditional question open for four of the five industries (travel shows its second group; its conditional answers appear in its previews)
- `demo-tours-review-` at 390 and 1440px
- `demo-<industry>-previews-1440` with the completed customer and team previews, and `demo-tours-previews-390` for the stacked phone layout

## D. Engineering evidence

| Check | Result |
|---|---|
| Lint, build, typecheck | Pass |
| `npm test` | 48 of 48: 19 existing contact tests, unchanged, and 29 new |
| `npm run test:site` | 50 of 50, 3 new |
| `tests/visual-audit.mjs`, Chromium, at 320, 390, 768, 1024, 1280 and 1440px | All 19 pages at all 6 widths, 0 findings |
| Demonstration in the browser | All five industries completed at every width, with keyboard selection, focus, error message, changed answers, restart and reload |
| axe WCAG 2.0 to 2.2 A and AA rules at 390 and 1440px | 0 violations, including a conditional question, the review and the previews for all five industries |
| Mutation check on the engine and tracker | 48 of 48 deliberate faults caught |

- **Every path is tested.** The unit tests walk all 55,072 combinations of choices across the five industries, with counters at their lowest and highest values, and check the review and both previews on each.
- **Negative tests** cover missing required answers, invalid and unknown values, markup supplied as an answer, answers to hidden questions, counters outside their limits, skipping ahead, and a review with a missing answer.
- **Mutation check:** the first run caught 46 of 49. One survivor was a redundant line, now removed. The other two led to stronger tests.
- **Changed existing tests:** one site test looked for labels from the old fixed demonstration. It now checks the new labels and more honesty statements. The browser audit's old demonstration steps are replaced by `tests/guided-demo-journey.mjs`, and 1280px is added. No other check changed.
- **WebKit** cannot run in the local environment. It runs in the "Website visual audit" workflow on the pull request, at 390 and 1440px.

These are automated checks, not an accessibility certification.

### Security and privacy review

- Demonstration answers are held in page memory only. The browser audit confirms no POST request, no API call, no change to local storage, session storage or cookies, no answer in the address bar and a clean state after a reload.
- There are no text fields, so personal information cannot be typed in.
- There is no form, endpoint, email, CRM record, credential or new dependency. There is no HTML injection: React escapes all text, and only listed options are accepted.
- The contact route, its protections, the Content Security Policy and the other security headers are unchanged.

### Performance

Lighthouse, median of three local runs on the same machine, simulated mobile and desktop profiles. These are lab figures, not field data from Fiji connections.

| Measure | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| Performance score | 99 | 100 | 100 | 100 |
| Accessibility, best practices, SEO | 100 | 100 | 100 | 100 |
| First Contentful Paint | 0.91 s | 1.06 s | 0.25 s | 0.29 s |
| Largest Contentful Paint | 0.91 s | 1.06 s | 0.25 s | 0.29 s |
| Total Blocking Time | 100 ms | 75 ms | 0 ms | 1 ms |
| Layout shift | 0.031 | 0.000 | 0.003 | 0.004 |
| JavaScript transferred | 180 KB | 188 KB | 183 KB | 192 KB |
| Images transferred | 17 KB | 17 KB | 9 KB | 44 KB |
| Data on first load | 339 KB | 377 KB | 390 KB | 437 KB |
| Page height at 390px / 1440px | 8,541px | 8,810px | 6,140px | 5,818px |
| Words in main content, FAQ closed | 739 | 836 | | |

First paint is about 0.15 s later on the simulated phone, because the page carries more content and one more font file. It stays well under the 2.5 s "good" threshold.

## Analytics

Events go through the existing Vercel Analytics integration, which stays off unless `NEXT_PUBLIC_ENABLE_ANALYTICS` is `true`.

| Event | Data | Recorded when |
|---|---|---|
| `guided_demo_viewed` | None | The demonstration scrolls into view, once per page load |
| `guided_demo_industry_selected` | `industry` | A different industry is chosen |
| `guided_demo_started` | `industry` | The first answer of an attempt |
| `guided_demo_completed` | `industry` | The previews are first shown in an attempt |
| `guided_demo_restarted` | `industry` | Start again is pressed |
| `guided_cta_clicked` | `placement`: `hero`, `demo` or `closing` | A contact button is pressed |

`industry` is one of `tours`, `travel`, `transport`, `trades` or `hotels`. Answers are never sent. A build with analytics enabled was checked in the browser: each event was recorded once and changing answers did not record a second completion. The privacy page describes these events when analytics is on.

**Evaluating after release.** There is no baseline, because analytics is off. Collect at least four comparable weeks before drawing conclusions.

| Question | Measure |
|---|---|
| Is the page found? | Visits to `/services/guided-enquiries` |
| Do visitors try it? | Started ÷ viewed |
| Do they finish? | Completed ÷ started |
| Which industries matter? | Started and completed by `industry` |
| Does it lead to contact? | `guided_cta_clicked` ÷ page visits, by `placement` |
| Does it bring enquiries? | Delivered enquiries (`enquiry_delivered`) about guided enquiry systems, counted from the enquiry inbox |
| Are they good enquiries? | Qualified enquiries and opportunities, recorded by the team |

A completed demonstration is not a lead. Only a delivered enquiry counts as one.

## Phase 2 recommendation: contact pre-selection

The contact form cannot be pre-selected from a link today, so none was added. If approved, the recommended approach is:

1. A short allow-list of topic keys, such as `guided-enquiries`, each mapped in code to an existing category and service. Unknown keys are ignored.
2. The key only sets the starting choice. Visitors can change it, and the server keeps validating the submission as it does now.
3. Never put demonstration answers, names or free text in the link.
4. Tests for each key, unknown keys, and a form that works without one.

## E. Commercial accuracy

- Prices are unchanged. The FAQ sends visitors to the services page for package prices.
- The existing Yavu statement, "a website with an agreed guided enquiry and email workflow", is kept. The page adds that custom journeys with conditional questions are scoped separately.
- CRM, quotation, routing and automation are described as optional and separately scoped.
- No testimonial, saving, conversion figure or certification is claimed. Benefits are described as what the solution is designed to do.
- The Unravel Viti description matches the published case study and the public enquiry page on its live website, viewed without submitting anything. JAD Travel's eight enquiry types match its published implementation record.
- All demonstration businesses, customers and references are labelled fictional.

## F. Risks, limitations and rollback

- No improvement in enquiries is claimed or measured.
- Unravel Viti's private source code was not inspected.
- The demonstration needs JavaScript. The rest of the page does not.
- It shows typical questions, not a finished design for any one business.
- WebKit coverage depends on the pull request workflow.

Product Owner decisions needed: approve or reject release, confirm what guided enquiry work the FJD 500 Yavu package includes, whether to turn on analytics at release, and whether to approve contact pre-selection for Phase 2.

Rollback: before merge, close the pull request. After release, revert the merge commit or use Vercel Instant Rollback.
