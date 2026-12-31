# Quantiqora — AKTU B.Tech Exam Preparation Platform

An academic resource hub for AKTU B.Tech students providing semester-wise and branch-wise **Previous Year Question Papers (PYQs)**, **Quantum solutions**, **handwritten & typed lecture notes**, **assignments**, and **official syllabi**.

**Live Platform:** [quantiqora.in](https://quantiqora.in)

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React + TypeScript
- **Styling**: Tailwind CSS
- **Deployment & Edge Runtime**: Cloudflare Workers via `@opennextjs/cloudflare` (`wrangler.jsonc`, `open-next.config.ts`)
- **Database**: Cloudflare D1 (SQLite) with SQL migrations (`migrations/0001_init.sql`)

## Key Features

- **Structured Study Navigation**: Browse resources by Year -> Branch -> Subject across Semesters 1–8.
- **Resource Categories**: Question Papers (PYQs), Lecture Notes, Quantum Solutions, Important Questions, Assignments, and PrepWave Special resources.
- **Search & Filtering**: Search across subject codes (e.g., `BCS501`) and topics with semester/category filters.
- **Admin & Moderation**: Protected admin dashboard (`src/app/admin`), contact submissions, and copyright takedown request workflow (`src/app/takedown`).
- **SEO & Compliance**: Dynamic `robots.ts`, `sitemap.ts`, `llms.txt`, privacy/terms/cookie pages.

## Project Structure

```text
├── migrations/
│   └── 0001_init.sql        # Cloudflare D1 schema (prepwave_items, upi_orders, contact_messages, takedown_requests, audit_logs, app_kv)
├── public/                  # Static assets, og-image.jpg, llms.txt
├── src/
│   ├── app/                 # Next.js App Router pages & API routes
│   ├── components/          # UI components (ResourceExplorer, AdminDashboard, Navbar, SearchBar, etc.)
│   ├── data/                # Resource datasets
│   └── lib/                 # D1/server helpers, admin auth, security & utilities
├── next.config.ts
├── open-next.config.ts
└── wrangler.jsonc
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

```bash
npm run dev        # Start Next.js development server
npm run build      # Build Next.js production bundle
npm run lint       # Run ESLint
npm run cf:build   # Build OpenNext bundle for Cloudflare Workers
```

## Database Setup (Cloudflare D1)

Apply the schema migration from `migrations/0001_init.sql`:

```bash
npx wrangler d1 execute quantiqora-db --remote --file=migrations/0001_init.sql
```
