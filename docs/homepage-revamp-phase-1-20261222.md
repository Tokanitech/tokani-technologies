# Homepage commercial and customer journey revamp, Phase 1 — 22 December 2026

Scope: the homepage and the smallest shared changes it needs. By later Product Owner direction it also includes a wording change on other pages (see "Development stages on other pages"). No change to URLs, prices, contact handling, email, hosting or dependencies. Baseline: `main` at `01bdbea` (PR #40). Not merged or released; release needs explicit Product Owner approval.

## Initial assessment

| Finding on the baseline homepage | Response |
|---|---|
| Prices for Tubu and Qaqa were hidden behind a three-way selector, two thirds of the way down the page. | Three cards directly after the hero, all prices visible in the HTML with no interaction. |
| Client work appeared three times: hero selector, approach cards, portfolio cards. | One showcase: problem, what was developed, benefit. |
| "Business first" was stated in the hero, the approach section, the assurance section and the story band. | One "Why Tokani" section. |
| Competing calls to action: a contact button in the header, hero, product section and closing section. | The header and closing section lead to contact. The hero leads to services and products. |
| Long page, mainly from stacked cards: 9,957px at 390px wide. | 8,024px. See measurements below. |
| Tala Leka screenshot was cropped on both sides; captured scrollbars were visible in others. | One 16:10 frame for all project screenshots, anchored top left, with scrollbars cropped out. |
| At 320px the header contact link wrapped onto two lines. | Its arrow is hidden at 340px and below. |

## Implementation decisions

- **Order:** hero, service pathways, Mai products, client work, Why Tokani, closing message. Existing section anchors (`top`, `services`, `platforms`, `work`, `case-studies`, `approach`, `story`, `contact`, `education-case`) are kept so old links still land correctly.
- **Prices** are read from `app/lib/content.ts`, which also feeds the service pages. The price notes are unchanged. A test compares the homepage with each service page.
- **Development stages are not shown on the homepage**, by Product Owner direction after the first review. This replaces the brief's homepage readiness disclosure. Each Mai product shows its purpose, features and benefit instead, and client projects show their category instead of a status. Nothing is described as launched or operational, and a link invites visitors to ask about availability. The same direction was later extended to the other pages; see "Development stages on other pages".
- **MaiHQ** is described by what it is designed to do, without a link, a product card or an enquiry option. The Product Owner confirmed public use of the name on 22 December 2026.
- **Client work** wording follows the published case studies. Benefits say what the work was designed to do and do not claim measured results. The historical Tala Leka case study keeps its scope and evidence.
- **Hero image** is the existing Unravel Viti website screenshot. It is stored locally, unlike the Tala Leka image, which is served from Cloudinary.
- **Interactive service journey** stays on `/services`. The homepage no longer has interactive widgets or animation of its own.
- **Page title, description, canonical URL and structured data** are unchanged.
- Styles used only by the removed homepage sections were deleted from `globals.css`. The 19 other routes were compared pixel by pixel with the baseline, before their wording changed, to confirm nothing else depended on them.

## Development stages on other pages

On 22 December 2026 the Product Owner asked for software development stages to come off every page, with features and benefits shown instead. Layouts, URLs, prices and page structure are kept.

| Page | Change |
| --- | --- |
| `/products` | Stage badges, "planned scope" and release notes removed. Cards keep audience, features and benefit. The shared panel says what the family is designed to do and offers to confirm availability, integrations and fit |
| `/products/logistics-fulfilment` | "Release gated" wording removed. The offline section invites visitors to try the Simulator or ask about availability |
| `/our-work`, `/case-studies` | Status badges removed. The "Work in development" section is gone, so its `#in-development` link no longer exists |
| `/case-studies/*` | The heading shows the project category. "Project status" becomes "Good to know" |
| `/about`, `/services/guided-enquiries` | Stage phrases replaced with what the solution does |

Kept on purpose, because they are not development stages: fictional and simulation data labels, "not an official FNU platform", "not a live quote", "not a visa-eligibility assessment", third-party integration limits, and the statements that no measured results or certification are claimed. No product is described as launched, live or operational. `status` in `app/lib/product-catalogue.ts` remains as an internal readiness record and is not rendered. A site test checks every public page for stage wording and launch claims.

## Vatudei Travel removed

On 22 December 2026 the Product Owner asked for Vatudei Travel to be removed. Its case study, portfolio card, homepage and website-service links, About page example, sitemap entry and image are gone. `/case-studies/vatudei` redirects temporarily (307) to `/case-studies`, so existing links still work and the page can be restored later. Older delivery records in `docs/` are kept as history. The site now has 19 public pages.

## Modified files

| File | Change |
|---|---|
| `app/page.tsx` | New section order and copy |
| `app/home.module.css` | New: homepage layout |
| `app/components/home-service-pathways.tsx` | New: Yavu, Tubu and Qaqa cards |
| `app/components/home-client-work.tsx` | New: client work showcase |
| `app/components/home-product-highlight.tsx`, `.module.css` | Mai family panel with features, benefits and MaiHQ |
| `app/components/work-showcase.tsx` | Removed: only the old hero used it |
| `app/lib/product-catalogue.ts` | Added homepage wording: `role`, `homeFeatures`, `homeBenefit` |
| `app/globals.css` | Unused homepage styles removed; 340px header fix |
| `tests/site.test.mjs` | Three homepage tests added; the service selector check now targets `/services`; stage and launch-claim checks now cover every public page |
| `docs/evidence/homepage-20261222/` | Before and after screenshots, 390px and 1440px |

## Verification (local, production build)

| Check | Result |
|---|---|
| `npm run lint`, `npm run build`, `npm run typecheck` | Pass |
| `npm test` | 19 of 19 |
| `npm run test:site` | 47 of 47 (checks for stage wording and Vatudei Travel were deliberately replaced) |
| `tests/visual-audit.mjs` in Chromium at 320, 390, 768, 1024 and 1440px | 100 of 100 route and width combinations, 20 of 20 navigation and mocked enquiry steps, 0 findings |
| axe on the homepage at all five widths, all default rules | 0 violations |
| Homepage overflow, broken images, console and page errors at all five widths | None |
| Other 19 routes against the baseline at 390, 768 and 1440px | 57 of 57 screenshots identical before the later wording change; the 7 routes neither later change touched are still identical (21 of 21) |

WebKit is not available in the local environment. It runs in the "Website visual audit" workflow on the pull request, which remains a merge gate. It passed in full, WebKit included, on the first version of this pull request (`ef51c84`); see the pull request checks for later commits. Audit enquiries are intercepted in the browser; no real enquiry was sent.

The local environment cannot reach Cloudinary. The Tala Leka image used in the local screenshots and measurements is the same image as served by the live site.

## Performance comparison

Lighthouse, median of three local runs on the same machine, simulated mobile and desktop profiles. These are lab figures, not field data from Fiji connections.

| Measure | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| Performance score | 100 | 99 | 100 | 100 |
| Accessibility, best practices, SEO | 100 | 100 | 100 | 100 |
| First Contentful Paint | 1.06 s | 1.06 s | 0.29 s | 0.29 s |
| Largest Contentful Paint | 1.06 s | 1.96 s | 0.33 s | 0.47 s |
| Total Blocking Time | 76 ms | 78 ms | 4 ms | 0 ms |
| Layout shift | 0.001 | 0.000 | 0.002 | 0.001 |
| Data on first load | 337 KB | 393 KB | 395 KB | 483 KB |
| Page height at 390px / 1440px | 9,957px | 8,024px | 7,140px | 4,581px |
| Words in main content | 860 | 705 | | |

The first text appears at the same time as before. Largest Contentful Paint is later because the hero photograph is now the largest element and is heavier than the plain dashboard image it replaces. It stays under the 2.5 s "good" threshold. Phones are given a smaller file, and the image is requested at high priority.

## Unresolved risks and limitations

- No conversion or enquiry improvement is claimed. Analytics remain off by default, so there is no baseline to compare against.
- The Tala Leka image depends on Cloudinary being available, as before.
- A newer axe version (4.14) than the one used in CI (4.10) reports `label-content-name-mismatch` on `/our-work` and `/case-studies`. It comes from the shared project card, predates this work and is outside this scope.
- Phase 2 enquiry pre-selection has not been started.

## Rollback

Before merge, close the pull request. After release, revert the merge commit or use Vercel Instant Rollback.
