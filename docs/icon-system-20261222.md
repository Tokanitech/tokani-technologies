# Tokani icon system — 22 December 2026

## Scope and design

A visual enhancement to the public website based on owner approval. Preserve product readiness, names, prices, existing service and form choices, routes, content, logos and operating boundaries. No product release, identity integration, billing, CRM or enquiry API changes. The existing shared-platform panel has a dashboard glyph; do not advertise MaiHQ as a released product or add it to the catalogue as part of this visual change.

- Phosphor React 2.1.10, pinned in the npm manifest and lockfile. Official project: https://github.com/phosphor-icons/react ; documentation: https://phosphoricons.com/. MIT licence notice is retained under `public/licenses/phosphor-icons.txt`. No icon subscription or runtime CDN.
- `app/components/tokani-icon.tsx` is the reusable decorative icon component and canonical product/service mapping. Use named, context-free SSR individual icon imports to avoid adding unnecessary React context or importing the entire collection. Inline controls use regular weight; tiles use duotone, with sizes and vertical alignment controlled centrally. Every icon accompanies readable text/label; decorative SVGs use `aria-hidden` and are not focusable.
- Use the approved Tokani brown, black, sky blue and deep blue family. Brown is used for Yavu and the existing exploratory MaiFinance treatment; Tubu uses blue, Qaqa black. Use restrained blue product icons elsewhere. Dark shared platform panel uses light symbols.
- Product icons: MaiRez calendar-check; MaiRun bus; MaiDelivery package; MaiFleet map-pin-line; MaiFinance receipt. The same glyphs appear in homepage cards, product jump navigation and product cards. Shared-platform icon: squares-four. Public tools use graduation cap and calculator.
- Service journey and comparison, contact channels and enquiry labels, mobile menu, engineering lifecycle and case-study card highlights use the same icon treatments. The homepage uses a compact horizontal icon-and-text layout on narrow screens, while service stage headings retain equal alignment.
- Keep original approved logo/brand artwork; glyphs are illustrative UI assets, not new proprietary product marks. Preserve native accessible select controls and existing semantic labels, focus affordances, reduced-motion behaviour and state management.

## Verification

Use existing quality and cross-browser visual CI workflows before merging. Local checks include lint, contact tests, build, typecheck, rendered site tests and targeted Chromium responsive/interaction checks (no email submission).

Local results on final implementation (Node 24.24.0): lint, typecheck and optimized Next.js production build passed; 19/19 contact tests and 44/44 rendered-site tests passed including matching SVG geometry, accessibility attributes and licence availability. Targeted headless Chromium browser checks passed at 1440, 768, 390 and 320 CSS pixels across seven routes (Home, Products, Services, Contact, Engineering & Assurance, Our Work and Simulator request). No horizontal overflow or page errors; category selection/reset, product navigation, service-stage switching and visible mobile-menu open/Escape-close verified. Reviewed desktop and mobile screenshots; compacted mobile product tiles and aligned stage headings, then repeated all checks. No real email or data submission. Browser runtime was installed separately in scratch space; it adds no website dependencies. Full cross-browser visual/axe audit is delegated to the existing GitHub Actions workflow and remains a merge gate.
