# Tokani website revamp — delivery record

## Baseline and source of truth

- Inspected production and GitHub main: `62082f8bce3b5b2d472c72ee0ed6351917b70e88`.
- Brand: supplied Tokani Brand Guidelines v1.1 and Our Story. Retain approved logo, Inter, white/black, brown and Fiji blue. Darkened action blue is used for readable white button text.
- Baseline: two sitemap URLs, no homepage canonical, desktop homepage measured at 14,759px at 1363px viewport, header navigation hidden below 880px without replacement.
- Vatudei evidence: `Tokanitech/vatudei-website-build`, main `3ace9585e98b3d0dd7446a4b298ce97203921a68`, `src/App.jsx`, `src/data.js`, README. Public build inspected at https://vatudei-website-build.vercel.app. Screenshot captured 19 September 2026.
- Vatudei has a service-navigation interface and appointment placeholders. User's later decision is enquiry-only, appointment scheduling deferred. Portfolio accurately labels it in development. No changes were made to Vatudei's own repository.

## Delivered

- Fourteen public pages: Home, Services, three service detail pages, Products, Our Work, About, Contact, Privacy and four case studies.
- Mobile navigation, keyboard focus and Escape dismissal; persistent contact entry; skip link; reduced-motion support.
- Shared navigation/footer/content components and short, evidence-based portfolio copy.
- CRM wording stays provider-neutral. Existing package prices retained; quotations explicitly define inclusions, licensing, renewals and support.
- Unravel URL retained. Existing homepage section anchors retained. Legacy .html paths redirect to new destinations.
- Unique titles/descriptions, canonical URLs, Open Graph, organisation and breadcrumb markup, Article markup for case studies, expanded sitemap, preview noindex/robots rules.
- Local Inter fonts and responsive Next.js image optimisation; non-critical images load lazily.
- Contact input validation, body-size cap, origin check, honeypot, email timeouts, no personal information in delivery error logs, confirmation failure isolation. No distributed rate limiter is claimed; configure platform rate limiting if abuse warrants it.
- Opt-in Vercel analytics events for delivered enquiries and contact-link clicks. Disabled by default. Events do not include form content. Query strings stripped from analytics page URLs.
- Removed old standalone HTML/CSS/JS and payload-unpack workflows; unified scripts and read-only CI checks.

## Content decisions and evidence limits

| Item | Treatment |
|---|---|
| CRM | Generic wording throughout public pages. |
| Yavu / Tubu prices | Existing FJD 500 / FJD 1,650 retained, not newly costed or approved commercial changes. Exact licences, domains and support still require quotation. |
| Qaqa | From FJD 2,500 for small defined scope, not a promise for a complete multi-tenant platform. |
| TravelOps | In development. Operators / Organisations naming from approved product direction; no assertion all listed workflow areas are complete. |
| Careers and Quote My Job | Public URLs returned 200 with matching product titles. Offline/privacy/count claims removed because not independently verified in this task. |
| FNU | Explicit Tokani demonstration, not an official platform or institutional endorsement. |
| Client outcomes | Delivered design/content scope only. No unsupported revenue, booking or ranking gains. |
| Unravel | Conservative launch-preparation status; final operational arrangements still need confirmation. |
| Vatudei | In-development project, screenshot of actual current build; appointment booking and production delivery not claimed. |
| Founder | Desmond Bale, Founder, with established sales/travel/customer-service context. No fabricated credentials. |
| Privacy | Operational notice aligned with current code; no claim of legal certification or a newly approved fixed retention period. |

## Search intent map (no keyword volume estimates claimed)

| Route | Main customer intent |
|---|---|
| / | Websites and business systems in Fiji; Tokani brand discovery |
| /services | Compare service stages and starting scope |
| /services/website-development | Website development for Fiji SMEs |
| /services/crm-workflows | CRM setup and customer follow-up for Fiji businesses |
| /services/custom-systems | Custom business software, workflows and applications |
| /products | Discover Tokani tools and development status |
| /our-work | Evaluate delivery examples |
| /case-studies/* | Examine a specific project, scope and status |
| /about | Understand the business, founder and working approach |
| /contact | Start an enquiry |

## External steps still outstanding

1. Search Console property access: no connector or authenticated performance data supplied. Verify domain ownership, sitemap submission, indexed pages and exclusions after release. Record impressions, clicks, queries and landing pages as baseline.
2. Analytics: select/enable measurement only after agreeing it with the owner; requires Vercel Web Analytics setup and NEXT_PUBLIC_ENABLE_ANALYTICS=true. Custom events can depend on Vercel plan support. Privacy page reflects the configured flag. Verify event receipt before reporting results.
3. Email: unit tests use a mocked provider; do not mistake them for live delivery proof. A real end-to-end send requires explicit permission to send a test message and a nominated test recipient. Keep RESEND_API_KEY and CONTACT_FROM_EMAIL in Vercel, never in git.
4. Public listing/local SEO: business address and eligibility have not been verified for a Google Business Profile. Do not create a listing or publish an invented street address.
5. Performance: prior PageSpeed API attempt returned quota exhausted. No Lighthouse or real-user Core Web Vitals score is claimed without a successful measurement.
6. Recheck search performance after release and sufficient data. No scheduled automation has been created.

## Release checklist

Verification completed on 19 September 2026: lint, TypeScript, production build, 10 mocked contact tests and 21 rendered-page checks all pass. Next.js and its ESLint configuration updated to 16.3.5, with patched transitive dependencies; npm audit reports zero known vulnerabilities. This is a dependency audit result, not a claim of comprehensive security certification. Browser preview review and live delivery are separate release checks.

- Review preview desktop/mobile and important page routes.
- CI: lint, contact failure tests, production build, typecheck, rendered-page checks.
- Confirm prices/inclusions and conservative product/client status language.
- Merge reviewed PR and verify Vercel production deployment.
- Confirm production canonical URLs, sitemap, robots, redirects and form behaviour.
- Complete authorised delivery and analytics tests and Search Console checks.


## JAD before-and-after case study — 6 October 2026

- Original screenshots supplied by the project owner (Tokani): image(2).png (Home), image(7).png (About), image(8).png (Corporate), image(5).png (Medical), image(6).png (Contact). Optimised as WebP for delivery in public/portfolio/jad-comparison without cropping or resizing; the supplied source images remain available separately.
- After screenshots captured from jad-site-build.vercel.app on 6 October 2026. Five matching pairs plus current Group and Visa pages. Screenshots retain their original viewport sizes; frames contain the whole image, and full-size links permit inspection.
- Groups/Visa failures are explicitly reported by the project owner, rather than independently diagnosed; no old failure diagnosis or before screenshot is claimed. No newly added service is inferred from unavailable pages.
- Contact comparison preserves credit for the existing form. The old map did not render in the supplied screenshot; the case study does not claim a map repair or verified email delivery.
- Comparison copy explains positioning, authentic imagery, practical corporate coordination, medical service boundaries and local enquiry context. Customer benefits are intended, with no measured conversion, revenue, SEO ranking or performance gains claimed.
- About screenshots now provide evidence, replacing the stale exclusion from the case study. Existing authentic team/storefront photography remains.
- Updated JAD description and dateModified; other case studies retain their dates and content.

## Logistics & Fulfilment product details

The Products listing links to a dedicated product page with an offline workflow, feature summary and business benefits. The description is independent of client deployments and states that offline driver mode is in Simulator testing. The page is included in the sitemap and covered by the rendered-site checks. Revisit the availability copy after a live rollout is confirmed.

The listing and detail page now explain the white-label offering, Standard village and district dispatch thresholds in the documented pilot setup, and the separate Premium dispatch path. The detail page distinguishes pending phone saves from confirmed sync and describes per-order proof on grouped runs. The whitepaper is held for later publication.

The Simulator request button leads to a dedicated logistics enquiry page. The form requires a name, company or organisation, email and enquiry details. Visitors can request team access, a guided walkthrough or ask a product question. The existing email service sends a labelled enquiry to the Tokani inbox and an acknowledgement to the requester. Email is the record of each enquiry.

Local production build, lint, TypeScript, 14 contact tests and 37 rendered-site checks passed. Email tests use mocked delivery. The browser audit covers navigation to the dedicated form and submission with an intercepted email request.

Customer acknowledgements use the approved Tokani logo and colours, with a Tokani Enquiries Team signature for the shared mailbox. Both HTML and plain text include the company name, enquiry email, phone, website and motto. The production build, local rendered-site checks and acknowledgement tests passed, and the build served the approved PNG logo.

### Products showcase layout

Logistics and Quote My Job place the product overview above a separate row for their original visuals. The visual panels sit side by side from 760 px and stack in reading order below that width. TravelOps, Tokani Careers and the logistics detail page keep their existing layouts.

Local verification passed for the production build, lint, TypeScript, 12 contact tests and 36 rendered-site tests. Chromium checks at nine widths from 320 to 1440 px verified the reading order, both visual layouts, keyboard operation of the channel selector and calculator, and navigation to the logistics detail page. The production merge follows preview review.

The Logistics visual row uses matching interactive diagrams for order intake and the four delivery stages. Captions, diagrams, controls and descriptions share row alignment on wider screens. Local build, lint, typecheck and all 48 tests passed. Chromium verified alignment and independent keyboard controls at eight widths from 320 to 1440 px.

### Our Work project highlights

Each of the nine portfolio entries on Our Work now includes two or three bullets pairing a delivered feature or demonstration capability with its practical use. Existing project statuses and detail links remain visible. The home page and Case Studies index continue to use the concise card layout.

Local build, lint, typecheck and all 48 tests passed. Chromium checks at six widths from 320 to 1440 px verified the lists, card positioning and case-study navigation. The production merge follows preview review.

### TokaniCRM website enquiry capture

The general and Logistics Simulator forms share server-side Zoho CRM intake. A unique enquiry reference makes a retry safe without merging separate messages from the same email address. Resend continues to notify Tokani and acknowledge the visitor. If CRM capture fails, the internal email marks the enquiry for manual follow-up and includes its reference. If neither capture path succeeds, the visitor can try again or email Tokani.

TokaniCRM's Leads module has the Website Enquiry Reference and Website Enquiry Type fields. Local production build, lint, typecheck, 18 contact tests and 37 rendered-site checks passed. Zoho and Resend calls in the contact tests are mocked. Activation and live preview verification require the site's Zoho OAuth grant in Vercel.
