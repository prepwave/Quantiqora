"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileQuestion,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  BRANCHES,
  BRANCH_LABELS,
  CATEGORY_META,
  type Resource,
  type ResourceCategory,
} from "@/data/resources";
import { useResources } from "@/lib/store";
import { ResourceGrid } from "./ResourceGrid";
import { cn } from "@/lib/utils";

interface YearOption {
  id: 1 | 2 | 3 | 4;
  label: string;
  subtitle: string;
  semesters: number[];
}

const YEAR_OPTIONS: YearOption[] = [
  { id: 1, label: "1st Year", subtitle: "Semester 1 & 2", semesters: [1, 2] },
  { id: 2, label: "2nd Year", subtitle: "Semester 3 & 4", semesters: [3, 4] },
  { id: 3, label: "3rd Year", subtitle: "Semester 5 & 6", semesters: [5, 6] },
  { id: 4, label: "4th Year", subtitle: "Semester 7 & 8", semesters: [7, 8] },
];

const CATEGORY_ORDER: {
  key: ResourceCategory;
  icon: typeof FileQuestion;
}[] = [
  { key: "question-paper", icon: FileQuestion },
  { key: "quantum", icon: Sparkles },
  { key: "notes", icon: BookOpen },
  { key: "important-questions", icon: HelpCircle },
  { key: "assignments", icon: ClipboardList },
  { key: "syllabus", icon: FileText },
];

interface GuidedStudyNavigatorProps {
  defaultCategory?: ResourceCategory | "all";
}

export function GuidedStudyNavigator({
  defaultCategory = "all",
}: GuidedStudyNavigatorProps) {
  const resources = useResources();

  const [selectedYear, setSelectedYear] = useState<YearOption | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  // Filter resources by defaultCategory if a specific page is using this
  const scopedResources = useMemo(() => {
    if (defaultCategory === "all") return resources;
    return resources.filter((r) => r.category === defaultCategory);
  }, [defaultCategory, resources]);

  // Resources for selected Year
  const yearResources = useMemo(() => {
    if (!selectedYear) return [];
    return scopedResources.filter((r) =>
      selectedYear.semesters.includes(r.semester)
    );
  }, [scopedResources, selectedYear]);

  // Available branches with resource counts for selected Year
  const branchOptions = useMemo(() => {
    if (!selectedYear) return [];
    return BRANCHES.map((branch) => {
      const count = yearResources.filter(
        (r) =>
          branch === "All Branches" ||
          r.branch === branch ||
          r.branch === "All Branches" ||
          (branch === "IT" && r.branch === "CSE")
      ).length;
      return { branch, count };
    }).filter((b) => b.count > 0);
  }, [selectedYear, yearResources]);

  // Resources for selected Year + Branch
  const branchResources = useMemo(() => {
    if (!selectedYear || !selectedBranch) return [];
    return yearResources.filter(
      (r) =>
        selectedBranch === "All Branches" ||
        r.branch === selectedBranch ||
        r.branch === "All Branches" ||
        (selectedBranch === "IT" && r.branch === "CSE")
    );
  }, [selectedYear, selectedBranch, yearResources]);

  // Unique subjects for selected Year + Branch
  const subjectList = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        code: string;
        semester: number;
        count: number;
        categories: Set<ResourceCategory>;
      }
    >();

    for (const r of branchResources) {
      const existing = map.get(r.subject);
      if (existing) {
        existing.count += 1;
        existing.categories.add(r.category);
      } else {
        map.set(r.subject, {
          name: r.subject,
          code: r.subjectCode,
          semester: r.semester,
          count: 1,
          categories: new Set([r.category]),
        });
      }
    }

    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [branchResources]);

  // Resources for selected Subject, grouped by category
  const subjectResources = useMemo(() => {
    if (!selectedSubject) return [];
    return branchResources.filter((r) => r.subject === selectedSubject);
  }, [branchResources, selectedSubject]);

  const groupedByCategory = useMemo(() => {
    const groups: {
      key: ResourceCategory;
      label: string;
      icon: typeof FileQuestion;
      items: Resource[];
    }[] = [];

    for (const { key, icon } of CATEGORY_ORDER) {
      const items = subjectResources
        .filter((r) => r.category === key)
        .sort((a, b) => b.year - a.year);
      if (items.length > 0) {
        groups.push({
          key,
          label: CATEGORY_META[key].label,
          icon,
          items,
        });
      }
    }
    return groups;
  }, [subjectResources]);

  const handleSelectYear = (yr: YearOption) => {
    setSelectedYear(yr);
    setSelectedBranch(null);
    setSelectedSubject(null);
  };

  const handleSelectBranch = (branch: string) => {
    setSelectedBranch(branch);
    setSelectedSubject(null);
  };

  const resetToYear = () => {
    setSelectedYear(null);
    setSelectedBranch(null);
    setSelectedSubject(null);
  };

  const stepNumber = !selectedYear
    ? 1
    : !selectedBranch
      ? 2
      : !selectedSubject
        ? 3
        : 4;

  return (
    <div className="space-y-6 rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {/* Step Progress & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold sm:text-sm">
          <button
            type="button"
            onClick={resetToYear}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors",
              stepNumber === 1
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-primary/15"
            )}
          >
            <span>1. Year</span>
            {selectedYear && <CheckCircle2 className="h-3.5 w-3.5" />}
          </button>

          <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />

          <button
            type="button"
            disabled={!selectedYear}
            onClick={() => {
              setSelectedBranch(null);
              setSelectedSubject(null);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors disabled:opacity-45",
              stepNumber === 2
                ? "bg-primary text-primary-foreground"
                : selectedBranch
                  ? "bg-secondary text-secondary-foreground hover:bg-primary/15"
                  : "border border-border bg-surface-elevated text-muted"
            )}
          >
            <span>2. {selectedBranch ?? "Branch"}</span>
            {selectedBranch && <CheckCircle2 className="h-3.5 w-3.5" />}
          </button>

          <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />

          <button
            type="button"
            disabled={!selectedBranch}
            onClick={() => setSelectedSubject(null)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors disabled:opacity-45",
              stepNumber === 3
                ? "bg-primary text-primary-foreground"
                : selectedSubject
                  ? "bg-secondary text-secondary-foreground hover:bg-primary/15"
                  : "border border-border bg-surface-elevated text-muted"
            )}
          >
            <span className="max-w-[160px] truncate">
              3. {selectedSubject ?? "Subject"}
            </span>
            {selectedSubject && <CheckCircle2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        {selectedYear && (
          <button
            type="button"
            onClick={() => {
              if (selectedSubject) setSelectedSubject(null);
              else if (selectedBranch) setSelectedBranch(null);
              else setSelectedYear(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back
          </button>
        )}
      </div>

      {/* STEP 1: Choose Year */}
      {!selectedYear && (
        <div>
          <h3 className="mb-1 text-lg font-extrabold text-foreground">
            Step 1: Select Your B.Tech Year
          </h3>
          <p className="mb-4 text-sm text-muted">
            Apna year choose karein — uske baad branch aur subjects dikhenge.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {YEAR_OPTIONS.map((yr) => {
              const count = scopedResources.filter((r) =>
                yr.semesters.includes(r.semester)
              ).length;
              return (
                <button
                  key={yr.id}
                  type="button"
                  onClick={() => handleSelectYear(yr)}
                  className="group flex flex-col items-start rounded-2xl border border-border bg-surface-elevated p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary/40 hover:shadow-sm"
                >
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-base font-extrabold text-foreground">
                    {yr.label}
                  </span>
                  <span className="mt-0.5 text-xs text-muted">
                    {yr.subtitle}
                  </span>
                  <span className="mt-3 rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {count} resources
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: Choose Branch */}
      {selectedYear && !selectedBranch && (
        <div>
          <h3 className="mb-1 text-lg font-extrabold text-foreground">
            Step 2: Select Branch ({selectedYear.label})
          </h3>
          <p className="mb-4 text-sm text-muted">
            {selectedYear.label} ({selectedYear.subtitle}) ke liye apni branch
            choose karein.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {branchOptions.map(({ branch, count }) => (
              <button
                key={branch}
                type="button"
                onClick={() => handleSelectBranch(branch)}
                className="group flex items-center justify-between rounded-2xl border border-border bg-surface-elevated p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary/40"
              >
                <div>
                  <span className="block text-base font-extrabold text-foreground group-hover:text-primary">
                    {BRANCH_LABELS[branch]}
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    {count} {count === 1 ? "resource" : "resources"} available
                  </span>
                </div>
                <ChevronRight
                  className="h-5 w-5 text-muted group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Choose Subject */}
      {selectedYear && selectedBranch && !selectedSubject && (
        <div>
          <h3 className="mb-1 text-lg font-extrabold text-foreground">
            Step 3: Select Subject ({selectedYear.label} &bull; {selectedBranch})
          </h3>
          <p className="mb-4 text-sm text-muted">
            {subjectList.length} subjects found. Koi bhi subject choose karein
            to uske PYQs, Notes &amp; Quantum ek format me dikhenge.
          </p>
          {subjectList.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">
              No subjects found for this combination yet.
            </p>
          ) : (
            <div className="space-y-6">
              {selectedYear.semesters.map((sem) => {
                const semSubjects = subjectList.filter((s) => s.semester === sem);
                if (semSubjects.length === 0) return null;
                return (
                  <div key={sem} className="space-y-3">
                    <h4 className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary-foreground">
                      Semester {sem} ({semSubjects.length} subjects)
                    </h4>
                    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {semSubjects.map((sub) => (
                        <button
                          key={sub.name}
                          type="button"
                          onClick={() => setSelectedSubject(sub.name)}
                          className="group flex flex-col justify-between rounded-xl border border-border bg-surface-elevated p-4 text-left transition-all hover:border-primary/50 hover:bg-secondary/40"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-xs font-bold text-primary">
                                {sub.code}
                              </span>
                              <span className="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
                                Sem {sub.semester}
                              </span>
                            </div>
                            <h5 className="mt-1.5 text-sm font-bold text-foreground group-hover:text-primary">
                              {sub.name}
                            </h5>
                          </div>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                            <span className="text-xs font-semibold text-muted">
                              {sub.count} {sub.count === 1 ? "file" : "files"}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                              Open <ChevronRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* STEP 4: Organized Subject Resources */}
      {selectedYear && selectedBranch && selectedSubject && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {selectedYear.label} &bull; {selectedBranch}
              </p>
              <h3 className="text-xl font-extrabold text-foreground">
                {selectedSubject}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-foreground">
              <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {subjectResources.length} Total Materials
            </span>
          </div>

          {groupedByCategory.map((group) => {
            const Icon = group.icon;
            return (
              <section key={group.key} className="space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h4 className="text-lg font-bold text-foreground">
                    {group.label} ({group.items.length})
                  </h4>
                </div>
                <ResourceGrid resources={group.items} />
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
