import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div
      role="status"
      className="mb-6 flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground"
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
        aria-hidden="true"
      />
      <p className="leading-relaxed">
        <strong className="font-semibold">Demo Catalog Mode:</strong> Sample
        AKTU entries are shown below for structure &amp; filtering preview.
        PDFs are marked as <em>Link Pending</em> until real Google Drive URLs
        are added in{" "}
        <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">
          src/data/resources.ts
        </code>
        .
      </p>
    </div>
  );
}
