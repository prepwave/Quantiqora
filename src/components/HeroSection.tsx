"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { SearchBar } from "./SearchBar";

export function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/question-papers?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/question-papers");
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface-elevated">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs">
            <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>AKTU B.Tech Exam Preparation Platform</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-primary">Quantiqora</span>
            <span className="mt-2 block text-2xl font-bold text-foreground/90 sm:text-3xl">
              Your Complete Exam Preparation Hub.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            AKTU PYQs, Quantum series PDFs, unit-wise notes, syllabus,
            assignments, aur related solution videos — sab kuch semester &amp;
            branch ke hisaab se ek hi jagah.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
              size="lg"
              placeholder="Search subject, code (BCS501), Quantum, PYQ, or semester..."
            />
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1 font-medium">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Quick try:
              </span>
              {["BCS501", "DBMS", "Data Structures", "Quantum", "Sem 3"].map(
                (tag) => (
                  <Link
                    key={tag}
                    href={`/question-papers?q=${encodeURIComponent(tag)}`}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
                  >
                    {tag}
                  </Link>
                )
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/question-papers"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              Explore Question Papers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/quantum"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Browse Quantum Solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
