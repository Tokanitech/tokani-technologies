# Guided enquiries and engineering assurance — 14 December 2026

Scope: extend the existing Tokani public website, not Unravel or Tala Leka. Preserve prices, product statuses, design system, contact API and infrastructure. Two new routes: /services/guided-enquiries and /engineering-assurance; update Unravel case study, home, services, About, footer and sitemap. Demo uses fixed fictional fixtures and React state only. No submission, email, persistent storage, new dependency or external API. Existing normal page analytics remain.

Evidence basis: Unravel source and project docs at ba7cf6d, including guided enquiry, communications, analytics, and reviewed release. Do not publish client-specific security counts, internal identifiers, residual weaknesses or claims of certification without approval. Benefits are intended, not measured. CRM and quotation extensions are proposed, separately scoped.

Acceptance: existing quality workflow including lint, unit tests, production build, typecheck, rendered pages, metadata, sitemap and security-header checks; browser/visual audit now includes both new routes and demo selection, navigation, output, reset and no submission. Review preview before merging; no production merge authorised in this implementation. No new subscriptions. Rollback: abandon branch before merge or revert the scoped change after release.
