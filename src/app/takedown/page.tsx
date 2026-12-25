import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TakedownForm } from "@/components/TakedownForm";

export const metadata: Metadata = {
  title: "Copyright Takedown & Grievance Request",
  description:
    "Submit a copyright complaint, resource removal, or link-disabling request on Quantiqora.",
  alternates: {
    canonical: "/takedown",
  },
};

export default function TakedownPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Copyright Takedown" }]} />

      <header className="mb-8 rounded-3xl border border-border bg-surface-elevated p-7 sm:p-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          <ShieldAlert className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Rights &amp; Content Removal</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          Copyright Complaint &amp; Takedown Request
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          If you are a copyright owner, author, publisher, or authorized
          representative and believe a link indexed on Quantiqora infringes your
          rights, submit the details below. Matching resources are flagged for
          review and disabled upon verification. For general inquiries, use{" "}
          <Link href="/contact" className="font-semibold text-primary underline">
            /contact
          </Link>
          .
        </p>
      </header>

      <TakedownForm />
    </div>
  );
}
