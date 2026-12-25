import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { HomeClientSections } from "@/components/HomeClientSections";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Quantiqora",
      url: SITE_URL,
      description:
        "Independent educational resource directory for AKTU PYQs, notes, syllabus, and study links.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/question-papers?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Quantiqora",
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.jpg`,
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        <HomeClientSections />

        {/* Call to Action */}
        <section className="rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Built for AKTU &amp; Expanding Soon</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Have Notes, PYQs, or Quantum PDFs to Share?
              </h2>
              <p className="text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Help thousands of juniors prepare smarter. Upload unit-wise PDFs
                and video links via the Admin Panel or share links with the
                Quantiqora community.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Admin Login
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
              >
                Contribute Resources
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
