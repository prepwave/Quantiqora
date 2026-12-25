import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act 2023)",
  description:
    "Quantiqora Privacy Policy detailing actual data collection, Cloudflare Workers logs, essential cookies, external Google Drive/YouTube links, and rights under India's DPDP Act 2023.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>DPDP Act 2023 &amp; IT Rules 2011 Transparency Notice</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last Updated: December 24, 2026 &bull; Applicable in India
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. Overview &amp; Applicable Indian Framework
          </h2>
          <p>
            <strong>Quantiqora</strong> is an independent educational resource
            platform. This Privacy Policy describes how we handle personal data
            in alignment with India&apos;s{" "}
            <strong>
              Digital Personal Data Protection Act, 2023 (DPDP Act)
            </strong>
            , the{" "}
            <strong>
              Digital Personal Data Protection Rules, 2025
            </strong>{" "}
            (notified November 13, 2025 with staggered commencement through May
            13, 2027), and the{" "}
            <strong>
              Information Technology (Reasonable Security Practices and Procedures
              and Sensitive Personal Data or Information) Rules, 2011
            </strong>
            .
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. Personal Data Actually Collected
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Public Browsing:</strong> No student registration,
              account creation, or login is required to search or view study
              resources.
            </li>
            <li>
              <strong>Contact &amp; Resource Contribution Form:</strong> When
              you submit{" "}
              <Link href="/contact" className="text-primary underline">
                /contact
              </Link>
              , we collect your Name, Email Address, Inquiry Type, Subject,
              Message, and optional Google Drive URL.
            </li>
            <li>
              <strong>Copyright Takedown Form:</strong> When you submit{" "}
              <Link href="/takedown" className="text-primary underline">
                /takedown
              </Link>
              , we collect Claimant Name, Email, Organization (optional),
              Resource identifier, Evidence URL (optional), and Complaint
              Details.
            </li>
            <li>
              <strong>Technical &amp; Edge Request Metadata:</strong> Quantiqora
              is hosted on Cloudflare Workers. Standard HTTP request metadata
              (including IP address, user-agent, and request timestamps) may be
              processed transiently by Cloudflare&apos;s edge network for DDoS
              mitigation, routing, and in-memory API rate limiting.
            </li>
            <li>
              <strong>Browser Storage &amp; Admin Cookie:</strong> We use{" "}
              <code className="font-mono text-xs">localStorage</code> for{" "}
              <code className="font-mono text-xs">color-scheme</code> (light/dark
              theme) and{" "}
              <code className="font-mono text-xs">quantiqora_cookie_consent</code>
              , and an <code className="font-mono text-xs">HttpOnly</code>{" "}
              session cookie (
              <code className="font-mono text-xs">quantiqora_admin_session</code>
              ) strictly for authenticated admin access on{" "}
              <code className="font-mono text-xs">/admin</code>.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            3. Purpose, Consent &amp; Retention
          </h2>
          <p>
            Form submissions are processed solely on the basis of your voluntary
            submission and consent to respond to inquiries, moderate
            contributed links, or process copyright takedown requests. We do{" "}
            <strong>not</strong> sell personal data or run third-party
            advertising trackers. Submissions are retained only as long as
            necessary for inquiry resolution, moderation, or legal compliance
            audit records.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            4. Third-Party Services
          </h2>
          <p>
            Quantiqora links to external <strong>Google Drive</strong> files and{" "}
            <strong>YouTube</strong> videos, and may relay contact submissions
            through <strong>Web3Forms</strong> or <strong>Resend</strong> when
            configured. When you open a Google Drive preview, watch a YouTube
            link, or submit a Web3Forms-relayed form, those third-party
            services process data under their own respective privacy policies.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            5. Security Safeguards
          </h2>
          <p>
            We enforce HTTPS transport, HTTP security headers (HSTS, CSP,
            X-Frame-Options, X-Content-Type-Options), HMAC-SHA256 signed{" "}
            <code className="font-mono text-xs">HttpOnly</code> admin cookies,
            input sanitization, same-origin checks, and rate limiting on
            sensitive endpoints.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            6. Your Rights &amp; Grievance Redressal
          </h2>
          <p>
            Subject to applicable provisions of the DPDP Act, 2023, you may
            request access to, correction of, or erasure of personal data you
            submitted via our forms, or withdraw consent for future
            communication, by submitting a request through our{" "}
            <Link href="/contact" className="font-semibold text-primary underline">
              Contact Form
            </Link>
            . Designated Grievance Officer contact details will be published
            here once finalized by the platform owner.
          </p>
        </section>
      </article>
    </div>
  );
}
