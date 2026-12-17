"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  FileQuestion,
  FileText,
  Flame,
  HelpCircle,
  Shield,
  Sparkles,
} from "lucide-react";
import { CATEGORY_META, type ResourceCategory } from "@/data/resources";
import { useResources, useSubjects } from "@/lib/store";
import { CategoryCard } from "./CategoryCard";
import { GuidedStudyNavigator } from "./GuidedStudyNavigator";
import { ResourceGrid } from "./ResourceGrid";
import { SemesterSelector } from "./SemesterSelector";

const CATEGORY_CARDS: {
  category: ResourceCategory;
  icon: typeof FileQuestion;
  badge?: string;
}[] = [
  { category: "question-paper", icon: FileQuestion, badge: "PYQs" },
  { category: "notes", icon: BookOpen },
  { category: "quantum", icon: Sparkles, badge: "Popular" },
  { category: "important-questions", icon: HelpCircle },
  { category: "assignments", icon: ClipboardList },
  { category: "syllabus", icon: FileText },
];

export function HomeClientSections() {
  const resources = useResources();
  const subjects = useSubjects();

  const latestResources = [...resources]
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    .slice(0, 3);

  const featuredSolved = resources.filter((r) => r.featured).slice(0, 3);

  const countByCategory = (cat: ResourceCategory) =>
    resources.filter((r) => r.category === cat).length;

  return (
    <>
      {/* Quick-access Category Cards */}
      <section aria-labelledby="categories-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              Explore Study Categories
            </h2>
            <p className="mt-1 text-sm text-muted">
              Sabhi AKTU exam resources neatly organized — pick what you need
              right now.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map(({ category, icon, badge }) => {
            const meta = CATEGORY_META[category];
            return (
              <CategoryCard
                key={category}
                title={meta.label}
                description={meta.description}
                href={meta.href}
                count={countByCategory(category)}
                icon={icon}
                badge={badge}
              />
            );
          })}
        </div>
      </section>

      {/* Step-by-step Year -> Branch -> Subject Guided Finder */}
      <section aria-labelledby="guided-finder-heading">
        <div className="mb-5">
          <h2
            id="guided-finder-heading"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            Find by Year &rarr; Branch &rarr; Subject
          </h2>
          <p className="mt-1 text-sm text-muted">
            Apna Year, Branch aur Subject select karein — sabhi PYQs, Notes
            aur Quantum ek organized format me paayein.
          </p>
        </div>
        <GuidedStudyNavigator defaultCategory="all" />
      </section>

      {/* Semester-wise Navigation */}
      <section
        aria-labelledby="semester-nav-heading"
        className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="semester-nav-heading"
              className="text-xl font-extrabold text-foreground sm:text-2xl"
            >
              Browse Semester-wise (Sem 1 – Sem 8)
            </h2>
            <p className="mt-1 text-sm text-muted">
              Apna semester select karein aur sidha uske PYQs, Notes &amp;
              Quantum dekhein.
            </p>
          </div>
          <SemesterSelector
            selectedSemester="all"
            hrefBase="/question-papers"
          />
        </div>
      </section>

      {/* Subjects Section */}
      <section aria-labelledby="popular-subjects-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Flame className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Course Subjects</span>
            </div>
            <h2
              id="popular-subjects-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-foreground"
            >
              Available Subjects
            </h2>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            Manage in Admin
          </Link>
        </div>

        {subjects.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((sub) => (
              <Link
                key={sub.id}
                href={`/question-papers?q=${encodeURIComponent(sub.code)}`}
                className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-primary/50 hover:bg-secondary/40"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-primary">
                    {sub.code}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-foreground group-hover:text-primary">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {sub.branch} &bull; Semester {sub.semester}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-sm text-muted">
              No subjects added yet. Log in to the Admin Panel to add subjects
              and upload unit-wise PDFs &amp; video links.
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Open Admin Panel
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* Latest Uploaded Resources */}
      {latestResources.length > 0 && (
        <section aria-labelledby="latest-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2
                id="latest-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground"
              >
                Latest Uploaded Resources
              </h2>
              <p className="mt-1 text-sm text-muted">
                Recently added question papers, notes, and Quantum guides.
              </p>
            </div>
            <Link
              href="/question-papers"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ResourceGrid resources={latestResources} />
        </section>
      )}

      {/* Featured Solved Papers */}
      {featuredSolved.length > 0 && (
        <section aria-labelledby="featured-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2
                id="featured-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground"
              >
                Featured Exam Prep Picks
              </h2>
              <p className="mt-1 text-sm text-muted">
                High-demand solved papers, Quantum editions, and important
                question banks.
              </p>
            </div>
            <Link
              href="/quantum"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Explore Quantum{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ResourceGrid resources={featuredSolved} />
        </section>
      )}
    </>
  );
}
