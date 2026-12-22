# 2027 refocus: website changes and evidence

Status: revised after an independent review, and ready for a second one. Not merged and not released. The first record below is unchanged. The [remediation record](#remediation-record-tr-1b) follows it and replaces it where they differ.

Baseline: `f7d537b` on `main`, the production version when this work began.

## What changed

- **Home.** The first screen says what Tokani does, who it helps and how to start. A five-step journey leads to Yavu, Tubu and Qaqa. A new industries section puts tourism and travel first and keeps the other industries in view.
- **Industries.** New pages: `/industries` and `/industries/tourism-travel`. Four other industries share the hub page, so there are no thin pages. Each journey step says how it would be delivered.
- **Services.** Benefits are written as business outcomes. Prices, inclusions, boundaries and renewal wording are unchanged.
- **Products.** Each Mai product starts with the problem it is designed to solve. MaiHQ is described as shared, not as a separate purchase. MaiFinance includes quotations.
- **Enquiry form.** Five categories, each with its own options, and an optional type of business. Visitors must agree to Tokani using their details. The server checks all of it. Software enquiries are described as an expression of interest on the form and in the acknowledgement.
- **Our work.** Client projects come first. Every case study answers the same five questions and states what results can be shown.

## Reusable parts

- `app/lib/industries.ts` holds the content for every industry section and page.
- `app/components/industry.tsx` holds the audience list, customer journey and industry pathway.
- `app/components/case-glance.tsx` renders the case study summary. Results come only from verified search records.
- `app/lib/enquiry-options.ts` is the single source for enquiry choices on the form and the server.

## Tests changed on purpose

- Home heading, main buttons, section order, enquiry labels and case study dates follow the approved scope.
- Added: consent, type of business, software acknowledgement, retired labels, journey order, industry pages, MaiHQ wording, money-handling wording and case study summaries.
- No test was removed or relaxed.

## Checks

Run on Node 22 with a production build. Enquiry emails were mocked, and the local server had no email key.

| Check | Result |
| --- | --- |
| `npm run lint`, `npm run typecheck`, `npm run build` | Pass, 27 static pages |
| `npm test` | 57 of 57 pass |
| `npm run test:site` | 60 of 60 pass |
| `tests/visual-audit.mjs`, Chromium | 22 routes at 6 widths, no findings. Accessibility rules run at 390 and 1440 |
| WebKit | Runs in CI only |
| Links and page anchors | No broken internal links or anchors |
| `npm audit` | 0 known vulnerabilities, no dependency changes |
| Lighthouse, home, simulated mobile, 3 runs each | Median performance 98 before and after. Largest paint 1.97 s before and 1.96 s after |

## Known limits

- A visitor who has the old form open during a release will see an error with Tokani's email address and phone number, because the old form does not send the agreement. Their text stays on the page.
- Enquiries reach the team by email. There is no CRM connection on `main`, before or after this work.
- The draft CRM work in pull request 23 maps the old category names and needs the new ones before it can be used.

## Rollback

Revert the merge commit, or use Vercel Instant Rollback to the previous production deployment. There are no data, environment or dependency changes to undo.

## Remediation record (TR-1B)

An independent review of commit `a65c07e` asked for corrections before final acceptance. The design, services, prices and package inclusions did not change.

### What changed, by requirement

- **Availability labels.** `app/lib/product-catalogue.ts` holds the recorded readiness of each Mai product and MaiHQ, and the public wording for it. The home page, Products, Industries, Tourism and travel, MaiDelivery, Simulator access and the enquiry form all read from it. The Products page also explains each label and calls features that are not released "planned", "being considered" or "designed to support".
- **MaiHQ.** Labelled as in development. It is described as designed to give one sign-in, dashboards, permissions, reporting and subscription management. It is not a separate purchase, and each product is designed to work without the others.
- **Customer confidentiality.** The Tala Leka case study now uses neutral wording for the initial merchant. Its four sample screenshots show neutral merchant, store and order names, and the page says so. A customer is named only when written permission is on record.
- **Enquiry form.** A form that was opened before an update is still refused without agreement or with an option that is no longer listed. The page now explains why, keeps what was written, offers a copy button and opens the updated form in a new tab. Nothing is stored. Other errors say that the text is still in the form.
- **Accessibility.** The first heading below the title on the Services page is now a second-level heading, with the same appearance. Header and footer links are at least 24 pixels tall.

### Tests changed on purpose

- The two tests that banned development stages followed an instruction dated 22 December 2026. The remediation directive replaced it. They now require the correct label on every page that presents a Mai product, forbid stage wording elsewhere, and still forbid internal wording and launch claims.
- The product card test now expects the heading that matches each product's readiness. "Key features" and "Business benefit" stay on MaiDelivery only.
- One check for a customer name on the Products page became a check of every page. The name is stored as a hash because this repository is public.
- Added: outdated forms, the public label for each product, MaiHQ independence, internal platform names, the replaced screenshots, and the label and recovery message in the browser enquiry journey.
- The visual audit also covers 375 and 430 pixels, so it now makes 220 page loads instead of 176.
- No test was removed, skipped or relaxed to get a pass.

### Local checks

| Check | Result |
| --- | --- |
| Clean install from the lockfile, `npm audit` | Pass, 0 known vulnerabilities, no dependency changes |
| Lint, type check, production build | Pass, 27 static pages |
| `npm test` | 58 of 58 pass |
| `npm run test:site` | 62 of 62 pass |
| `tests/visual-audit.mjs`, Chromium | 176 page loads at 8 widths and both enquiry journeys, no findings |
| Keyboard pass on 12 pages at 390, 1280 and landscape 844 | Every stop had a visible focus style and none was hidden by the header |
| WebKit | Runs in CI only |

The commit, CI runs, preview deployment and performance results are listed in the pull request. These are internal engineering checks, not a formal WCAG certification.

### Known limits

- A page opened from the version before this work cannot show the new message. It shows an error with Tokani's email address and phone number, and the text stays in the form.
- The published search results for JAD Travel and Macquarie Travelworld were approved on 22 December 2026. The raw evidence was not available to this review, so the results were checked against the evidence register only.
- MaiPay is at the research stage. It is not in the catalogue and is recorded only as a future research dependency.
- Pull request 23 needs changes before it can be used with the new enquiry form.

### Rollback

As above. To undo only this remediation, revert its commits on the branch.
