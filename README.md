# Tokani Technologies

Corporate website for Tokani Technologies, built with Next.js App Router and deployed through Vercel.

## Development

Use Node.js 22.13 or later.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` when configuring email or CRM capture. Never commit credentials.

## Verification

```sh
npm run lint
npm test
npm run build
npm run typecheck
npm start
# In a second terminal:
npm run test:site
```

`npm test` checks validation and failure handling using mocked Resend and Zoho responses. `test:site` checks the running production server (default http://localhost:3000, override TEST_BASE_URL).

## Deployment

Vercel uses the standard `npm run build`. Preview deployments carry noindex and disallow crawling; production uses canonical URLs under https://www.tokani.com.fj.

Required email configuration: RESEND_API_KEY. Optional CONTACT_FROM_EMAIL defaults to Tokani Technologies <askme@tokani.com.fj>. Recipients are server-controlled. General enquiries go to askme@tokani.com.fj.

### Website enquiries in Zoho CRM

1. Verify that the Leads layout has `Website_Enquiry_Reference` as a unique 64-character text field and `Website_Enquiry_Type` as a text field. The site's Zoho OAuth grant only needs `ZohoCRM.modules.leads.CREATE`.
2. Set `ZOHO_ACCOUNTS_DOMAIN` to the organisation's Zoho Accounts hostname, and set `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET` and `ZOHO_REFRESH_TOKEN` in Vercel. Store credential values as server-side secrets. Use the Zoho organisation approved for the environment and scope preview variables to the test branch.
3. Set `ZOHO_CRM_ENQUIRIES_ENABLED=true` on that branch's Preview environment and redeploy. Submit a general enquiry and a Simulator request with the same controlled test email. Verify two leads with different references and types, each with the right details and branded acknowledgement. Retry one identical submission with its original reference and verify that no new lead was created. Verify the flagged inbox fallback with CRM unavailable.
4. After preview verification, add Production configuration and roll out. If needed, set `ZOHO_CRM_ENQUIRIES_ENABLED=false` and redeploy to use email-only intake. If an internal email is marked **CRM follow-up needed**, check the enquiry reference in Zoho before entering the lead manually.

NEXT_PUBLIC_ENABLE_ANALYTICS is false by default. Enable only with the agreed Vercel Analytics setup; no form contents are collected in custom events.

See [delivery record](docs/revamp-delivery.md) for source evidence, content decisions, external dependencies and release checks.
