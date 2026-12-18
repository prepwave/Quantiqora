"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Compass, SlidersHorizontal } from "lucide-react";
import { type ResourceCategory } from "@/data/resources";
import { useResources } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SearchBar } from "./SearchBar";
import { SemesterSelector } from "./SemesterSelector";
import { FilterSidebar, type FilterState } from "./FilterSidebar";
import { ResourceGrid } from "./ResourceGrid";
import { Pagination } from "./Pagination";
import { EmptyState } from "./EmptyState";
import { GuidedStudyNavigator } from "./GuidedStudyNavigator";

interface ResourceExplorerProps {
  defaultCategory?: ResourceCategory | "all";
  hideCategoryFilter?: boolean;
  pageSize?: number;
}

function matchesSemester(
  item: { semester: number; subjectCode: string; subject: string },
  selectedSem: number | "all"
): boolean {
  if (selectedSem === "all") return true;
  if (item.semester === selectedSem) return true;

  // AKTU 1st Year (Sem 1 & 2) rotates Physics/Chemistry cycle subjects across both semesters
  if ((selectedSem === 1 || selectedSem === 2) && (item.semester === 1 || item.semester === 2)) {
    const isMath1 = item.subjectCode === "BAS103" || /mathematics-?i\b/i.test(item.subject);
    const isMath2 = item.subjectCode === "BAS203" || /mathematics-?ii\b/i.test(item.subject);
    if (selectedSem === 1 && isMath2) return false;
    if (selectedSem === 2 && isMath1) return false;
    return true;
  }

  return false;
}

export function ResourceExplorer(props: ResourceExplorerProps) {
  const searchParams = useSearchParams();
  return <ResourceExplorerInner key={searchParams.toString()} {...props} />;
}

function ResourceExplorerInner({
  defaultCategory = "all",
  hideCategoryFilter = false,
  pageSize = 9,
}: ResourceExplorerProps) {
  const searchParams = useSearchParams();
  const resources = useResources();

  const hasInitialSearchOrFilter = Boolean(
    searchParams.get("q") ||
      searchParams.get("semester") ||
      searchParams.get("subject")
  );

  const [viewMode, setViewMode] = useState<"guided" | "filter">(
    hasInitialSearchOrFilter ? "filter" : "guided"
  );

  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>(() => {
    const semParam = searchParams.get("semester");
    const catParam = searchParams.get("category") as ResourceCategory | null;
    const subParam = searchParams.get("subject");

    return {
      semester:
        semParam && !Number.isNaN(Number(semParam)) ? Number(semParam) : "all",
      branch: "all",
      subject: subParam ?? "all",
      category: catParam ?? defaultCategory,
      subCategory: "all",
    };
  });

  const categoryPool = useMemo(() => {
    return resources.filter((item) => {
      if (filters.category !== "all" && item.category !== filters.category) {
        return false;
      }
      if (!matchesSemester(item, filters.semester)) {
        return false;
      }
      if (
        filters.branch !== "all" &&
        item.branch !== filters.branch &&
        item.branch !== "All Branches" &&
        !(filters.branch === "IT" && item.branch === "CSE")
      ) {
        return false;
      }
      return true;
    });
  }, [filters.branch, filters.category, filters.semester, resources]);

  const availableSubjects = useMemo(() => {
    return Array.from(new Set(categoryPool.map((r) => r.subject))).sort();
  }, [categoryPool]);

  const availableSubCategories = useMemo(() => {
    return Array.from(
      new Set(
        categoryPool
          .map((r) => r.subCategory)
          .filter((v): v is string => Boolean(v))
      )
    ).sort();
  }, [categoryPool]);

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return resources.filter((item) => {
      if (filters.category !== "all" && item.category !== filters.category) {
        return false;
      }
      if (!matchesSemester(item, filters.semester)) {
        return false;
      }
      if (
        filters.branch !== "all" &&
        item.branch !== filters.branch &&
        item.branch !== "All Branches" &&
        !(filters.branch === "IT" && item.branch === "CSE")
      ) {
        return false;
      }
      if (filters.subject !== "all" && item.subject !== filters.subject) {
        return false;
      }
      if (
        filters.subCategory !== "all" &&
        item.subCategory !== filters.subCategory
      ) {
        return false;
      }

      if (tokens.length > 0) {
        const yearLabel =
          item.semester <= 2
            ? "1st year"
            : item.semester <= 4
              ? "2nd year"
              : item.semester <= 6
                ? "3rd year"
                : "4th year";

        const haystack = [
          item.title,
          item.subject,
          item.subjectCode,
          item.description,
          item.unit ?? "",
          yearLabel,
          `sem ${item.semester}`,
          `semester ${item.semester}`,
          item.branch,
          item.category,
          item.subCategory ?? "",
        ]
          .join(" ")
          .toLowerCase();

        const compactHaystack = haystack.replace(/[^a-z0-9]/g, "");

        const matchesAll = tokens.every((token) => {
          const compactToken = token.replace(/[^a-z0-9]/g, "");
          return (
            haystack.includes(token) ||
            (compactToken.length > 0 && compactHaystack.includes(compactToken))
          );
        });

        if (!matchesAll) {
          return false;
        }
      }

      return true;
    });
  }, [filters, query, resources]);

  const totalPages = Math.max(1, Math.ceil(filteredResources.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedResources = filteredResources.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const updateFilters = (next: Partial<FilterState>) => {
    setFilters((prev) => {
      const merged = { ...prev, ...next };
      if (
        next.category !== undefined ||
        next.semester !== undefined ||
        next.branch !== undefined
      ) {
        merged.subject = "all";
      }
      return merged;
    });
    setCurrentPage(1);
  };

  const resetAll = () => {
    setQuery("");
    setFilters({
      semester: "all",
      branch: "all",
      subject: "all",
      category: defaultCategory,
      subCategory: "all",
    });
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("guided")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            viewMode === "guided"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          Year &rarr; Branch &rarr; Subject
        </button>
        <button
          type="button"
          onClick={() => setViewMode("filter")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            viewMode === "filter"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Search &amp; All Filters
        </button>
      </div>

      {viewMode === "guided" ? (
        <GuidedStudyNavigator defaultCategory={defaultCategory} />
      ) : (
        <div>
          <div className="mb-6 space-y-4">
            <SearchBar
              value={query}
              onChange={(val) => {
                setQuery(val);
                setCurrentPage(1);
              }}
            />
            <SemesterSelector
              selectedSemester={filters.semester}
              onSelect={(sem) => updateFilters({ semester: sem })}
            />
          </div>

          <div className="grid min-w-0 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <FilterSidebar
              filters={filters}
              onChange={updateFilters}
              onReset={resetAll}
              availableSubjects={availableSubjects}
              availableSubCategories={availableSubCategories}
              hideCategoryFilter={hideCategoryFilter}
            />

            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                <p>
                  Showing{" "}
                  <span className="font-semibold text-foreground">
                    {filteredResources.length}
                  </span>{" "}
                  {filteredResources.length === 1 ? "resource" : "resources"}
                </p>
                {(query ||
                  filters.semester !== "all" ||
                  filters.branch !== "all" ||
                  filters.subject !== "all" ||
                  filters.subCategory !== "all") && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Reset all filters
                  </button>
                )}
              </div>

              {paginatedResources.length > 0 ? (
                <>
                  <ResourceGrid resources={paginatedResources} />
                  <Pagination
                    currentPage={safePage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              ) : (
                <EmptyState
                  title={
                    resources.length === 0
                      ? "No resources uploaded yet"
                      : undefined
                  }
                  description={
                    resources.length === 0
                      ? "Admin panel (/admin) se subjects aur unit-wise PDFs & video links add karein."
                      : undefined
                  }
                  onReset={resources.length > 0 ? resetAll : undefined}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
