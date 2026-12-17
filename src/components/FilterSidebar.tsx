"use client";

import { Filter, RotateCcw } from "lucide-react";
import {
  BRANCHES,
  CATEGORY_META,
  type ResourceCategory,
} from "@/data/resources";

export interface FilterState {
  semester: number | "all";
  year: number | "all";
  branch: string;
  subject: string;
  category: ResourceCategory | "all";
  subCategory: string;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: Partial<FilterState>) => void;
  onReset: () => void;
  availableYears: number[];
  availableSubjects: string[];
  availableSubCategories?: string[];
  hideCategoryFilter?: boolean;
}

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  availableYears,
  availableSubjects,
  availableSubCategories = [],
  hideCategoryFilter = false,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.semester !== "all" ||
    filters.year !== "all" ||
    filters.branch !== "all" ||
    filters.subject !== "all" ||
    (!hideCategoryFilter && filters.category !== "all") ||
    filters.subCategory !== "all";

  return (
    <aside
      aria-label="Resource filters"
      className="rounded-2xl border border-border bg-surface p-5"
    >
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <Filter className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 className="text-sm uppercase tracking-wider">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-primary transition-colors hover:bg-secondary"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Clear
          </button>
        )}
      </div>

      <div className="space-y-4">
        {!hideCategoryFilter && (
          <div>
            <label
              htmlFor="filter-category"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Category
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) =>
                onChange({
                  category: e.target.value as ResourceCategory | "all",
                })
              }
              className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="all">All Categories</option>
              {(Object.keys(CATEGORY_META) as ResourceCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_META[cat].shortLabel}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="filter-semester"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Semester
          </label>
          <select
            id="filter-semester"
            value={filters.semester}
            onChange={(e) =>
              onChange({
                semester:
                  e.target.value === "all" ? "all" : Number(e.target.value),
              })
            }
            className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All Semesters (1–8)</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-branch"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Branch
          </label>
          <select
            id="filter-branch"
            value={filters.branch}
            onChange={(e) => onChange({ branch: e.target.value })}
            className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All Branches</option>
            {BRANCHES.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-year"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Academic Year
          </label>
          <select
            id="filter-year"
            value={filters.year}
            onChange={(e) =>
              onChange({
                year: e.target.value === "all" ? "all" : Number(e.target.value),
              })
            }
            className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All Years</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Subject
          </label>
          <select
            id="filter-subject"
            value={filters.subject}
            onChange={(e) => onChange({ subject: e.target.value })}
            className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All Subjects</option>
            {availableSubjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        {availableSubCategories.length > 0 && (
          <div>
            <label
              htmlFor="filter-subcategory"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Type
            </label>
            <select
              id="filter-subcategory"
              value={filters.subCategory}
              onChange={(e) => onChange({ subCategory: e.target.value })}
              className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="all">All Types</option>
              {availableSubCategories.map((subCat) => (
                <option key={subCat} value={subCat}>
                  {subCat}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </aside>
  );
}
