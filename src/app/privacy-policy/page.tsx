import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act 2023)",
  description:
    "Quantiqora Privacy Policy in compliance with India's Digital Personal Data Protection Act, 2023 (DPDP Act) and IT Rules, 2011.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Indian Law Compliant (DPDP Act 2023 &amp; IT Act 2000)</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last Updated: December 17, 2026 &bull; Applicable in India
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. Overview &amp; Legal Basis
          </h2>
          <p>
            <strong>Quantiqora</strong> respects your privacy and processes
            minimal personal data in accordance with the{" "}
            <strong>
              Digital Personal Data Protection Act, 2023 (DPDP Act)
            </strong>{" "}
            and the{" "}
            <strong>
              Information Technology (Reasonable Security Practices and Procedures
              and Sensitive Personal Data or Information) Rules, 2011
            </strong>{" "}
            of India.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. Information We Collect
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Browsing Study Materials:</strong> No account, login,
              phone number, or personal details are required to browse, search,
              or download study links on Quantiqora.
            </li>
            <li>
              <strong>Contact &amp; Resource Submission Form:</strong> When you
              voluntarily submit a message on{" "}
              <Link href="/contact" className="text-primary underline">
                /contact
              </Link>
              , we collect your Name, Email Address, Subject, and Message solely
              to respond to your inquiry or review your submitted study link.
            </li>
            <li>
              <strong>Essential Browser Storage:</strong> Theme preference (light
              or dark mode) and cookie notice acknowledgement are stored locally
              in your browser.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            3. Purpose Limitation &amp; Third-Party Sharing
          </h2>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal
            information, nor do we run third-party advertising trackers. External
            PDFs and videos open on third-party platforms (Google Drive and
            YouTube), which are governed by Google&apos;s Privacy Policy.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            4. Your Rights Under the DPDP Act, 2023
          </h2>
          <p>As a Data Principal in India, you have the right to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Request summary/access to any personal data you submitted via our
              contact form.
            </li>
            <li>Request correction or erasure of your submitted details.</li>
            <li>Withdraw consent for future communication at any time.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            5. Grievance Redressal (IT Rules Compliance)
          </h2>
          <p>
            For any privacy concern, data deletion request, or grievance under
            the IT Act, 2000 / DPDP Act, 2023, please contact the Quantiqora
            Grievance Officer through our{" "}
            <Link href="/contact" className="font-semibold text-primary underline">
              Contact &amp; Grievance Form
            </Link>
            . All valid requests are acknowledged and addressed within statutory
            timelines.
          </p>
        </section>
      </article>
    </div>
  );
}
