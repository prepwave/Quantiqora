import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  FolderGit2,
  GraduationCap,
  Layers,
  Video,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Quantiqora",
  description:
    "Learn about Quantiqora — our mission to organize AKTU PYQs, Quantum solutions, notes, syllabus, and solution videos in one clean, student-first hub.",
  alternates: { canonical: "/about" },
  ...buildSocialMetadata({
    url: "/about",
    title: "About Quantiqora | Your Complete Exam Preparation Hub",
    description:
      "Why we built Quantiqora for AKTU students and how we plan to expand across Indian universities.",
  }),
};

const PILLARS = [
  {
    icon: Layers,
    title: "Everything in One Place",
    description:
      "No more hunting across dozens of Telegram channels or broken blogs. PYQs, Quantum PDFs, notes, syllabus, assignments, and video solutions live together.",
  },
  {
    icon: BookOpenCheck,
    title: "Semester & Branch First",
    description:
      "Every resource is tagged with Course, Branch, Semester (1–8), Subject Code, and Year so you find the exact paper or unit in seconds.",
  },
  {
    icon: Video,
    title: "Notes + Video Synergy",
    description:
      "Where available, we pair question papers and notes with related YouTube lectures and PYQ solution walkthroughs.",
  },
  {
    icon: FolderGit2,
    title: "Fast, Lightweight & Static",
    description:
      "Zero ads, zero login walls, and instant client-side filtering. PDFs are linked directly from Google Drive for reliable viewing and downloading.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About" }]} />

      <header className="rounded-3xl border border-border bg-surface-elevated p-7 sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Our Mission</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Built to Simplify Exam Preparation for{" "}
          <span className="text-primary">AKTU Students</span>
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          <strong>Quantiqora</strong> — <em>Your Complete Exam Preparation Hub</em>{" "}
          — was created with one simple goal: har student ko exam ke time par
          sahi notes, previous year question papers, Quantum solutions,
          syllabus, aur solution videos bina kisi clutter ke ek jagah mil
          jayein.
        </p>
      </header>

      <section aria-labelledby="pillars-heading" className="mt-12">
        <h2
          id="pillars-heading"
          className="mb-6 text-2xl font-extrabold tracking-tight text-foreground"
        >
          Why Quantiqora?
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="roadmap-heading"
        className="mt-12 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <Compass className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h2
              id="roadmap-heading"
              className="text-xl font-extrabold text-foreground"
            >
              Beyond AKTU: Expanding Across Indian Universities
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              While Quantiqora starts with Dr. A.P.J. Abdul Kalam Technical
              University (AKTU) B.Tech semesters and subject codes, our
              structured catalog is designed to scale to other state technical
              universities and degree programs across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/question-papers"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Browse Resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
