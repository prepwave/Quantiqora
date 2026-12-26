import type { Metadata } from "next";
import { FileUp, Mail, MessageSquare } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Contribute",
  description:
    "Reach out to the Quantiqora team to share AKTU PYQs, notes, Quantum PDFs, or suggest new subjects and solution videos.",
  alternates: { canonical: "/contact" },
  ...buildSocialMetadata({
    url: "/contact",
    title: "Contact & Contribute | Quantiqora",
    description:
      "Send a message or contribute Google Drive study material links to Quantiqora.",
  }),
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
          chahte hain? Send us a message directly using the form below — no
          external mail app required.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ContactForm />

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-base font-bold text-foreground">
              Direct Inbox Delivery
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Your message goes straight to the Quantiqora team inbox. We
              review resource requests and broken link reports regularly.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <FileUp className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-base font-bold text-foreground">
              Share Study Materials
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Have clean handwritten notes, PYQs, or Quantum PDFs on Google
              Drive? Include the Subject Name, Code, Semester, and Drive link.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-base font-bold text-foreground">
              Fast Response
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Include your email address in the form so we can reply when your
              requested subject or paper is uploaded.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
