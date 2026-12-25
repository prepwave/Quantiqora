# Quantiqora — Pre-Deployment Checklist

Use this checklist as the final gate before authorizing a production deployment to Cloudflare Workers.

---

## Automated Verification Results (Observed Locally)
- [x] `npm run lint` — Exited with code `0`
- [x] `npx.cmd tsc --noEmit` — Exited with code `0`
- [x] `npm run build` — Exited with code `0` (25 routes compiled)
- [x] `verify_suite.mjs` — All 9 assertions passed:
  - [x] All 15 routes return `200` with security headers
  - [x] `robots.txt` and `sitemap.xml` validated
  - [x] `/admin` has `noindex`
  - [x] All unauthenticated privileged endpoints return `401`
  - [x] Auth rejects bad credentials without leaking admin email
  - [x] Authenticated admin login, `HttpOnly` cookie, and `REMOVED` filtering verified
  - [x] Contact validation & submission verified
  - [x] Takedown validation & submission verified
  - [x] Login rate limiting (`429`) verified

---

## Blocking Manual Gate Items (Must Be Checked Before Deploy)
- [ ] **Secrets Configured:** `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` set in Cloudflare Workers secrets (no default/dev credentials in production).
- [ ] **Copyright Clearance:** `UNKNOWN_RIGHTS` resources in `data/db.json` reviewed; unauthorized commercial Quantum/book PDFs removed or marked `REMOVED`.
- [ ] **Legal Identity Added:** Real operator name, Grievance Officer name, contact email, and Indian postal address added to `/privacy-policy` and `/terms`.
- [ ] **Persistent Storage:** Cloudflare D1 or KV bound in `wrangler.jsonc` if live `/admin`, `/contact`, and `/takedown` mutations must persist across Worker restarts.
- [ ] **Custom Domain & WAF:** Custom domain attached and Cloudflare WAF rate limiting enabled on `/api/admin/login`, `/api/contact`, and `/api/takedown`.
- [ ] **Explicit Owner Authorization:** Owner reviews all 8 audit reports and explicitly approves `wrangler deploy`.

---

## Current Deployment Gate Status
**STATUS: `BLOCKED` (Pending Manual Actions 1–4 above)**  
Do not run `wrangler deploy` until blocking P0 items are resolved and owner approval is granted.
