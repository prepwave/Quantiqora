import type { Metadata } from "next";
import { FileUp, Mail, MessageSquare, Share2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact & Contribute",
  description:
    "Reach out to the Quantiqora team to share AKTU PYQs, notes, Quantum PDFs, or suggest new subjects and solution videos.",
  openGraph: {
    title: "Contact & Contribute | Quantiqora",
    description:
      "Get in touch with Quantiqora or contribute Google Drive study material links.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <header className="mb-10 rounded-3xl border border-border bg-surface-elevated p-7 sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Contact &amp; Contribute
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          Koi missing subject paper, notes, ya Google Drive link share karna
          chahte hain? Quantiqora is a static, community-driven hub — reach out
          directly via email below.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold text-foreground">Direct Email</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            For general questions, broken link reports, or subject requests,
            email us directly. Your default mail app will open with no forms or
            tracking required.
          </p>
          <div className="mt-5">
            <a
              href="mailto:hello@quantiqora.edu?subject=Quantiqora%20Inquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              hello@quantiqora.edu
            </a>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Share2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold text-foreground">
            Submit a Google Drive Link
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Have clean handwritten notes, AKTU PYQs, or Quantum PDFs on Google
            Drive? Send us the shareable link with Subject Name, Subject Code,
            Semester, and Year.
          </p>
          <div className="mt-5">
            <a
              href="mailto:contribute@quantiqora.edu?subject=Resource%20Submission%20-%20Quantiqora&body=Subject%20Name%3A%0ASubject%20Code%3A%0ASemester%3A%0AYear%3A%0ACategory%20(PYQ%2FNotes%2FQuantum)%3A%0AGoogle%20Drive%20Link%3A%0AYouTube%20Solution%20Link%20(optional)%3A"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <FileUp className="h-4 w-4" aria-hidden="true" />
              Email Resource Submission
            </a>
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <MessageSquare
            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-bold text-foreground">
              For Maintainers: Adding Resources Locally
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              All resources on Quantiqora are managed cleanly in{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/data/resources.ts
              </code>
              . Add a new object with your Google Drive{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
                fileUrl
              </code>{" "}
              and optional{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
                videoUrl
              </code>{" "}
              /{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
                solutionVideoUrl
              </code>
              , set{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
                isDemo: false
              </code>
              , and redeploy to Vercel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
