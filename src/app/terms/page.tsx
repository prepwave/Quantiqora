import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Use & Copyright Policy",
  description:
    "Quantiqora Terms of Use, non-affiliation notice, resource rights management, prohibited activities, and copyright takedown procedure.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms & Copyright" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Scale className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Terms of Use &amp; Copyright Compliance</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Terms of Use &amp; Copyright Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Effective Date: December 24, 2026 &bull; Governing Law: India
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. Independent Educational Platform (No AKTU Affiliation)
          </h2>
          <p>
            <strong>Quantiqora</strong> is an independent, free educational
            resource directory for engineering students. Quantiqora is{" "}
            <strong>not</strong> affiliated with, endorsed by, or an official
            website of Dr. A.P.J. Abdul Kalam Technical University (AKTU) or any
            other university.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. Resource Availability, Accuracy &amp; External Links
          </h2>
          <p>
            Quantiqora indexes links to external third-party storage (such as
            Google Drive) and video platforms (such as YouTube) and does not
            host third-party PDFs on its own servers. We do not guarantee the
            completeness, accuracy, or continuous availability of external
            links. Students should verify official syllabus updates and exam
            schedules on their university&apos;s official portal.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            3. Copyright, Ownership &amp; Rights Status
          </h2>
          <p>
            Quantiqora claims <strong>no ownership</strong> over third-party
            question papers, syllabi, notes, guides, or videos. All copyrights
            and trademarks remain with their respective owners, authors,
            publishers, or institutions. Resources in our catalog carry an
            explicit rights review status (such as{" "}
            <code className="font-mono text-xs">UNKNOWN_RIGHTS</code>,{" "}
            <code className="font-mono text-xs">OFFICIAL_PUBLIC_SOURCE</code>,{" "}
            <code className="font-mono text-xs">OPEN_LICENSE</code>, or{" "}
            <code className="font-mono text-xs">VERIFIED_PERMISSION</code>) and
            are reviewed by administrators. Listing an external link does not
            grant users a license to commercially redistribute third-party works.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            4. User-Submitted Material &amp; Prohibited Activities
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Contributors submitting links via{" "}
              <Link href="/contact" className="text-primary underline">
                /contact
              </Link>{" "}
              must confirm they hold rights or permission to share the material.
              Submitted links are queued for admin moderation and are not
              automatically published.
            </li>
            <li>
              Users must not attempt to bypass authentication, scrape/abuse
              APIs, submit spam or malicious URLs, or use the platform for
              unauthorized commercial redistribution of copyrighted works.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            5. Copyright Complaints &amp; Takedown Procedure
          </h2>
          <p>
            If you are a copyright owner or authorized representative and believe
            any link indexed on Quantiqora infringes your rights under the{" "}
            <strong>Indian Copyright Act, 1957</strong>, please submit a notice
            on our{" "}
            <Link href="/takedown" className="font-semibold text-primary underline">
              Copyright Takedown Page
            </Link>
            . Matching resources are flagged for review and disabled upon
            verification.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            6. Limitation of Liability &amp; Applicable Law
          </h2>
          <p>
            To the extent permitted by applicable Indian law, Quantiqora is
            provided on an &ldquo;as-is&rdquo; basis without warranties of any
            kind. Nothing in these Terms limits or excludes any statutory rights
            that cannot be waived under Indian law (including applicable
            provisions of the Consumer Protection Act, 2019). These Terms are
            governed by the laws of India.
          </p>
        </section>
      </article>
    </div>
  );
}
