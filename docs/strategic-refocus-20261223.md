# 2027 refocus: website changes and evidence

Status: ready for management review. Not merged and not released.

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
