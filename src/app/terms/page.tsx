import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Use & Copyright Disclaimer",
  description:
    "Quantiqora Terms of Use, Educational Fair Dealing notice under the Indian Copyright Act 1957, and IT Rules 2021 Takedown Policy.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms & Disclaimer" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Scale className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>IT Act 2000 &amp; Indian Copyright Act 1957</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Terms of Use &amp; Educational Disclaimer
          </h1>
          <p className="mt-2 text-sm text-muted">
            Effective Date: December 17, 2026 &bull; Jurisdiction: India
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. Educational Purpose Only
          </h2>
          <p>
            <strong>Quantiqora</strong> is an independent student exam
            preparation hub designed to help AKTU and Indian university students
            discover organized notes, previous year question papers (PYQs),
            syllabus guides, and lecture videos. Quantiqora is{" "}
            <strong>not</strong> an official website of Dr. A.P.J. Abdul Kalam
            Technical University (AKTU).
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. External Hosting &amp; Intermediary Status
          </h2>
          <p>
            Quantiqora does not host PDF files on its own servers. All document
            links point to publicly shared external Google Drive resources or
            public YouTube videos for educational convenience, consistent with
            Section 79 of the{" "}
            <strong>Information Technology Act, 2000</strong> and the{" "}
            <strong>
              IT (Intermediary Guidelines and Digital Media Ethics Code) Rules,
              2021
            </strong>
            .
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            3. No Ownership Claimed &amp; Attribution
          </h2>
          <p>
            Quantiqora claims <strong>no ownership or copyright</strong> over
            any third-party university question papers, syllabi, handwritten
            notes, commercial study guides, or video lectures linked on this
            platform. All copyrights, trademarks, book titles, and university
            names belong strictly to their respective authors, publishers,
            educators, and universities. Resources are indexed purely for{" "}
            <strong>free, non-commercial educational reference</strong>.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            4. 24–48 Hour Copyright Takedown Guarantee (IT Rules, 2021)
          </h2>
          <p>
            We respect the intellectual property rights of creators and
            publishers under the <strong>Indian Copyright Act, 1957</strong> and
            comply with due-diligence obligations under the{" "}
            <strong>IT Rules, 2021</strong>. If you are a copyright owner or
            authorized representative and want any linked resource removed:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Submit a takedown request via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary underline"
              >
                Contact &amp; Grievance Form
              </Link>{" "}
              (include the resource title/URL and brief proof of ownership).
            </li>
            <li>
              Upon receiving a valid request, we commit to reviewing and{" "}
              <strong>permanently removing the link within 24–48 hours</strong>.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            5. Limitation of Liability
          </h2>
          <p>
            While we strive for accuracy in semester, branch, and subject-code
            tagging, students should always verify exam dates, official codes,
            and syllabus updates on the official AKTU portal.
          </p>
        </section>
      </article>
    </div>
  );
}
