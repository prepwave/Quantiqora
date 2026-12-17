import type { Metadata } from "next";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Quantiqora uses strictly essential cookies and browser storage with zero advertising or third-party tracking.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

      <article className="space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <header className="border-b border-border pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Cookie className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Zero Tracking &bull; Essential Storage Only</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Cookie &amp; Local Storage Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last Updated: December 17, 2026
          </p>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            1. What Cookies &amp; Storage We Use
          </h2>
          <p>
            Quantiqora uses <strong>strictly necessary</strong> browser storage
            and security cookies only. We do <strong>not</strong> use ad
            networks, behavioral profiling, or third-party analytics cookies.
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
                  <td className="px-4 py-3">HttpOnly Cookie</td>
                  <td className="px-4 py-3">
                    Secures authenticated admin sessions (admin panel only).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    color-scheme
                  </td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">
                    Remembers your light or dark theme preference.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    quantiqora_cookie_consent
                  </td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">
                    Records that you acknowledged the essential cookie notice.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <h2 className="text-lg font-bold text-foreground">
            2. Managing Cookies
          </h2>
          <p>
            You can clear or block cookies and site storage anytime via your
            browser settings. For questions, reach us via the{" "}
            <Link href="/contact" className="font-semibold text-primary underline">
              Contact Page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
