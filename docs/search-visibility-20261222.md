# Search visibility case studies and badges, 22 December 2026

## What changed

- `SearchVisibilityBadge` shows a dated search result. It appears on the JAD and Macquarie cards on Our Work, and near the top of both case studies, where it links to the detailed results.
- The JAD case study has a new section, "From website redevelopment to search visibility".
- Macquarie Travelworld has a new case study. Its Our Work card now opens that page instead of an external preview address. The live website link is on the case study.
- The JAD entry in the homepage's client work section has one line linking to the result. No homepage section was added.

## Decisions

- **Data in the repository.** Records are typed static data in `app/lib/search-visibility.ts`. There is no database, new dependency, environment variable or outside request.
- **Hidden unless complete.** A record shows only if it is verified, approved, has evidence, and qualified in every check. The written section disappears with it.
- **30-day limit.** After 30 days the label changes from "Verified December 2026" to "Past result, checked December 2026". The home, Our Work and case study pages rebuild daily so this needs no deployment.
- **One link per card.** Portfolio cards are already a single link, and links cannot be nested. The badge there is text inside that link and is included in its accessible name.
- **Search wording.** The badge search is "Corporate travel management Fiji", the approved claim, not the directive's suggested "Corporate travel Fiji".
- **No cause claimed.** The page describes the work and the results separately. There is no earlier data, so there is no before-and-after claim.
- **Metadata.** The JAD title and description now mention SEO. Existing Article and BreadcrumbList data covers both pages, and the sitemap picks up the new page.

## Checks run locally

- Lint, type check and production build passed.
- 54 of 54 unit tests and 54 of 54 rendered-site tests passed. Before the change these were 48 and 50.
- Chromium at 320, 390, 768, 1024 and 1440 pixels on Home, Our Work, the case study list and the JAD, Macquarie and DFC case studies: no overflow or page errors. A long search term with an unbroken word wraps inside the badge.
- axe WCAG A and AA rules at 390 and 1440 pixels on the same pages: no violations.
- Keyboard: badges, the measurement details and the Macquarie card work with Enter, and focus is visible.
- Expiry: with the server clock moved forward 40 days and a short rebuild interval in a scratch copy, all three page types changed to "Past result".
- The text of the DFC, Unravel Viti and Tala Leka case studies, Contact and Simulator request pages is unchanged. No enquiry was submitted.

WebKit is covered by the repository's visual audit workflow, not these local checks.

## Release

- The product owner approved the merge and production deployment on 22 December 2026.
- This work did not separately confirm client agreement to publication. If a client objects, set its records to `withdrawn` and remove any related case study text.
- Next search check due 21 January 2027. See `docs/seo-evidence-register.md`.
