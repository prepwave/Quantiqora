# Quantiqora — India Legal Compliance Audit

**Scope:** Digital Personal Data Protection (DPDP) Act, 2023; DPDP Rules, 2025 (G.S.R. 846(E)); Information Technology Act, 2000 & IT Rules, 2021; Copyright Act, 1957; Consumer Protection Act, 2019.  
**Disclaimer:** This technical audit is not formal legal advice and does not certify legal compliance.

---

## 1. Classification of Obligations

| Category | Legal Provision | Applicability to Quantiqora |
|---|---|---|
| **Mandatory** | **Copyright Act, 1957** | Applies directly to linking, indexing, hosting, or redistributing third-party PDFs, notes, books, and question papers. |
| **Mandatory (when in force / applicable)** | **DPDP Act, 2023 & DPDP Rules, 2025** | Applies to digital personal data collected via `/contact` and `/takedown` forms (names, emails, IP logs). DPDP Rules, 2025 (notified Nov 13, 2025) have staggered commencement: Rules 1, 2, 17–21 (Nov 13, 2025); Rule 4 (Nov 13, 2026); Rules 3, 5–16, 22, 23 (May 13, 2027). |
| **Conditional** | **IT Act, 2000 Sec. 79 & IT Rules, 2021** | Safe harbor is **conditional** on qualifying as an "intermediary" and fulfilling Rule 3 due diligence (including appointing a resident Grievance Officer, 24h acknowledgment, 15-day disposal). Actively curating/uploading resources via `/admin` may disqualify pure intermediary status for those items. |
| **Conditional** | **Consumer Protection Act, 2019** | Quantiqora is currently free with no paid transactions; however, misleading claims (e.g., claiming official AKTU affiliation or guaranteed accuracy) must be avoided. |
| **Voluntary Best Practice** | Clear Privacy/Cookie disclosures, audit logs, and transparent takedown form | Implemented to align early with DPDP principles and user trust. |

---

## 2. Detailed Issue Log

### `LEG-01`: Unsupported Section 79 & 24–48 Hour Takedown Claims
- **Severity:** P1 (High)
- **Affected route or file:** `src/app/terms/page.tsx`
- **Original problem:** Previous Terms asserted blanket Section 79 safe-harbor protection and promised a universal 24–48 hour copyright takedown guarantee without establishing intermediary eligibility or operational backing.
- **Applicable requirement:** IT Act, 2000 Section 79; IT Rules, 2021; truthful legal disclosures.
- **Implemented solution:** Rewrote `src/app/terms/page.tsx` to remove blanket Section 79 claims and unsupported 24–48h statutory guarantees; clearly stated Quantiqora is an independent educational resource hub not affiliated with AKTU; preserved statutory consumer/user rights; and linked to `/takedown` for rights-holder complaints.
- **Test result:** `PASS` — `/terms` returns HTTP 200 in `verify_suite.mjs` and `npm run build` succeeds.
- **Remaining action:** Owner must review final legal text with qualified Indian legal counsel if needed.
- **Status:** `FIXED`

### `LEG-02`: Privacy Policy & Cookie Policy Alignment with Actual App Behavior
- **Severity:** P1 (High)
- **Affected route or file:** `src/app/privacy-policy/page.tsx`, `src/app/cookies/page.tsx`, `src/components/CookieBanner.tsx`
- **Original problem:** Policies needed to accurately reflect actual data collection (`/contact`, `/takedown`), `quantiqora_admin_session` cookie, `color-scheme` and `quantiqora_cookie_consent` localStorage keys, Cloudflare Workers edge processing, and external Google Drive / YouTube / Web3Forms processing, as well as the DPDP Rules 2025 staggered timeline.
- **Applicable requirement:** DPDP Act, 2023; DPDP Rules, 2025 (G.S.R. 846(E)); accurate privacy & cookie notices.
- **Implemented solution:** Updated `src/app/privacy-policy/page.tsx`, `src/app/cookies/page.tsx`, and `src/components/CookieBanner.tsx` to document exact cookies/localStorage keys, Cloudflare edge logs, external service links (Google Drive, YouTube, Web3Forms/Resend when configured), data retention, and DPDP Rules 2025 dates without confusing cookie-notice acknowledgment with optional tracking consent.
- **Test result:** `PASS` — `/privacy-policy` and `/cookies` return HTTP 200 in `verify_suite.mjs`.
- **Remaining action:** Update policies if analytics or Google AdSense scripts are added later.
- **Status:** `FIXED`

### `LEG-03`: Missing Owner Legal Identity & Grievance Officer Details
- **Severity:** P0 (Critical)
- **Affected route or file:** `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`, `src/app/contact/page.tsx`
- **Original problem:** No verified legal operator name, Indian Grievance Officer name, dedicated grievance email, or physical postal address is configured in the repository.
- **Applicable requirement:** IT Rules, 2021 (Rule 3(2) Grievance Officer details if claiming intermediary duties) and DPDP Act, 2023 (Data Fiduciary contact details).
- **Implemented solution:** Avoided fabricating any fake name, email, or postal address; documented the requirement in `MANUAL_ACTION_REQUIRED.md`.
- **Test result:** `NOT APPLICABLE` (manual owner input required).
- **Remaining action:** Owner must provide real operator name, Grievance Officer name, contact email, and Indian postal address, then insert them into the legal pages.
- **Status:** `MANUAL ACTION REQUIRED`

---

## Conclusion: India Legal Compliance Readiness
**Status:** `PARTIAL / MANUAL ACTION REQUIRED`  
Technical disclosures and routes are aligned with current Indian statutory frameworks, but production readiness requires owner-supplied Grievance Officer / Data Fiduciary contact details (`LEG-03`).
