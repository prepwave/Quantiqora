import type { Metadata } from "next";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cookie & Storage Policy",
  description:
    "How Quantiqora uses strictly necessary cookies, localStorage, and how external Google Drive, YouTube, and Web3Forms integrations behave.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Cookie className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Essential Storage Disclosure</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Cookie &amp; Local Storage Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last Updated: December 24, 2026
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. First-Party Cookies &amp; Browser Storage
          </h2>
          <p>
            Quantiqora currently loads no first-party advertising or behavioral
            analytics scripts. We use only the following strictly necessary
            storage items:
          </p>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-surface-elevated text-xs uppercase text-foreground">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    quantiqora_admin_session
                  </td>
                  <td className="px-4 py-3">HttpOnly Cookie (SameSite=Lax)</td>
                  <td className="px-4 py-3">
                    Secures authenticated admin sessions on{" "}
                    <code className="font-mono text-xs">/admin</code> (7-day
                    expiry).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    color-scheme
                  </td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">
                    Stores your light or dark theme preference.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    quantiqora_cookie_consent
                  </td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">
                    Records that you acknowledged the essential storage notice
                    banner.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. Third-Party Services &amp; Future Changes
          </h2>
          <p>
            When you preview or open external <strong>Google Drive</strong>{" "}
            PDFs, follow <strong>YouTube</strong> links, or submit the contact
            form via <strong>Web3Forms</strong>, those third-party providers may
            process requests or set cookies under their own policies.
          </p>
          <p>
            Acknowledging our essential storage banner is{" "}
            <strong>not</strong> consent for optional advertising or analytics
            tracking. If advertising (such as Google AdSense) or analytics are
            introduced in the future, this policy will be updated and explicit
            consent controls will be implemented where required.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            3. Managing Browser Storage
          </h2>
          <p>
            You can clear or block cookies and{" "}
            <code className="font-mono text-xs">localStorage</code> anytime in
            your browser settings. For questions, reach us via{" "}
            <Link href="/contact" className="font-semibold text-primary underline">
              /contact
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
