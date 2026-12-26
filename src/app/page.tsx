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
      alternateName: ["Quantiqora AKTU", "Quantiqora Exam Hub"],
      url: SITE_URL,
      description:
        "Quantiqora (quantiqora.in) is an independent educational resource hub for AKTU B.Tech students offering previous year question papers (PYQs), unit-wise notes, syllabus, Quantum solutions, and assignments.",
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
      description:
        "Quantiqora is an independent Indian EdTech study resource directory for AKTU B.Tech PYQs, notes, syllabus, and exam preparation.",
      sameAs: [
        "https://github.com/prepwave/Quantiqora",
        "https://youtube.com/@prepwave",
        "https://www.instagram.com/techwavebyps/",
        "https://whatsapp.com/channel/0029VaC98FnAe5VkUAcpnH1k",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Quantiqora?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Quantiqora (quantiqora.in) is a free, independent educational resource hub for AKTU (Dr. A.P.J. Abdul Kalam Technical University) B.Tech students, organizing previous year question papers (PYQs), unit-wise notes, syllabus PDFs, Quantum solutions, important questions, and assignments in one place.",
          },
        },
        {
          "@type": "Question",
          name: "Is Quantiqora free for AKTU students?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Quantiqora provides free access to indexed study material links, semester-wise PYQs, notes, and video solution references without requiring user registration.",
          },
        },
        {
          "@type": "Question",
          name: "Is Quantiqora an official AKTU website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Quantiqora is an independent student-built educational resource directory and is not officially affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU).",
          },
        },
      ],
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

        {/* Brand Entity & FAQ Section for Search & AI Clarity */}
        <section
          aria-labelledby="about-quantiqora-heading"
          className="rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="max-w-3xl space-y-3">
            <h2
              id="about-quantiqora-heading"
              className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl"
            >
              What is Quantiqora?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              <strong className="text-foreground">Quantiqora</strong> (
              <span className="font-mono text-foreground">quantiqora.in</span>) is
              an independent Indian educational resource platform built for{" "}
              <strong className="text-foreground">
                AKTU (Dr. A.P.J. Abdul Kalam Technical University)
              </strong>{" "}
              and B.Tech students. Instead of searching across scattered links,
              students can browse semester-wise and branch-wise{" "}
              <Link
                href="/question-papers"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Previous Year Question Papers (PYQs)
              </Link>
              ,{" "}
              <Link
                href="/notes"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                unit-wise notes &amp; syllabus
              </Link>
              ,{" "}
              <Link
                href="/quantum"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Quantum solutions
              </Link>
              ,{" "}
              <Link
                href="/important-questions"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                important questions
              </Link>
              , and{" "}
              <Link
                href="/assignments"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                assignments
              </Link>{" "}
              in one organized hub.
            </p>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-secondary/50 p-4">
              <dt className="text-sm font-bold text-foreground">
                Free &amp; Open Access
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Browse semester 1–8 study links and video solution references
                without mandatory login.
              </dd>
            </div>
            <div className="rounded-2xl bg-secondary/50 p-4">
              <dt className="text-sm font-bold text-foreground">
                Branch &amp; Subject Filter
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Filter materials across CSE, IT, ECE, EE, ME, and CE by subject
                name, code, or semester.
              </dd>
            </div>
            <div className="rounded-2xl bg-secondary/50 p-4">
              <dt className="text-sm font-bold text-foreground">
                Independent Directory
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Built independently by student creators (PrepWave) and not
                officially affiliated with AKTU.
              </dd>
            </div>
          </dl>
        </section>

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
