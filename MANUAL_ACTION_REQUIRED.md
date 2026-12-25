# Manual Actions Required Before Production Deployment

The following actions **cannot** be automated safely or require owner decisions, legal identity details, copyright permissions, or production credentials.

---

## 1. P0 — Configure Production Secrets (Cloudflare Workers)
Set the following environment variables/secrets via Cloudflare Dashboard or `wrangler secret put` (never commit `.env` or hardcode secrets):
- `ADMIN_EMAIL` (authorized admin login email)
- `ADMIN_PASSWORD` (strong unique password)
- `ADMIN_SESSION_SECRET` (random 32+ byte secret for HMAC session signing)
- `CONTACT_RECIPIENT_EMAIL` (inbox for contact/contribution notifications)
- `WEB3FORMS_ACCESS_KEY` or `RESEND_API_KEY` (if email delivery from `/contact` is enabled)

Reference template: `.env.example`.

---

## 2. P0 — Copyright & Rights Audit of Existing 1,664 Resources
All 1,664 existing resources in `data/db.json` are currently tagged `UNKNOWN_RIGHTS`.
- **Action Required:**
  1. Review commercial third-party materials (especially **Quantum series** books/solutions and third-party textbooks/notes).
  2. Remove (`REMOVED`) any copyrighted material for which you do not have written permission or a valid open license.
  3. Update verified items in `data/db.json` (or via `/admin` -> **Rights & Takedowns**) to `OFFICIAL_PUBLIC_SOURCE`, `OPEN_LICENSE`, or `VERIFIED_PERMISSION` with accurate `originalSource` / `copyrightOwner` / `licenseType`.
- **AdSense Gate:** Do **not** apply for Google AdSense until `UNKNOWN_RIGHTS` resources are audited and infringing items are removed.

---

## 3. P0 — Publish Real Legal Operator & Grievance Officer Details
To avoid fabricating personal or legal details, no Grievance Officer name, business registration, or postal address was invented.
- **Action Required:** Update `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`, and `src/app/contact/page.tsx` with:
  - Legal operator / owner name (individual or entity)
  - Designated Grievance Officer name (India resident, if claiming IT Rules 2021 compliance)
  - Dedicated grievance/takedown email address
  - Physical Indian postal address for legal notices

---

## 4. P1 — Configure Durable Storage for Production Writes (Cloudflare D1 / KV)
- Currently `wrangler.jsonc` bundles static `data/db.json` and uses in-memory `memoryDb` in `src/lib/serverDb.ts` for runtime updates (new resources, takedowns, contact inbox moderation, audit logs).
- On Cloudflare Workers, in-memory changes do **not** persist across Worker restarts or multiple edge isolates.
- **Action Required:** Provision a Cloudflare D1 database (or KV namespace), bind it in `wrangler.jsonc`, and wire `src/lib/serverDb.ts` to read/write persistently before relying on live `/admin` or `/takedown` mutations in production.

---

## 5. P2 — Custom Production Domain & Cloudflare WAF
- `https://app.quantiqora.workers.dev` is suitable for staging.
- Before final production launch & AdSense review:
  1. Connect a custom domain (e.g., `quantiqora.in` / `quantiqora.com`) in Cloudflare Workers & DNS.
  2. Configure Cloudflare Edge Rate Limiting on `/api/admin/login`, `/api/contact`, and `/api/takedown` so rate limits apply globally across all isolates.
  3. Update `sitemap.ts`, `robots.ts`, and canonical URLs to use the custom domain.
