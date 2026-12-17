"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface SemesterSelectorProps {
  selectedSemester: number | "all";
  onSelect?: (semester: number | "all") => void;
  hrefBase?: string;
}

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export function SemesterSelector({
  selectedSemester,
  onSelect,
  hrefBase,
}: SemesterSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Filter by semester"
      className="flex flex-wrap items-center gap-2"
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect("all")}
          aria-pressed={selectedSemester === "all"}
          className={cn(
            "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
            selectedSemester === "all"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          All Semesters
        </button>
      ) : null}

      {SEMESTERS.map((sem) => {
        const active = selectedSemester === sem;
        const label = `Sem ${sem}`;

        if (hrefBase && !onSelect) {
          return (
            <Link
              key={sem}
              href={`${hrefBase}?semester=${sem}`}
              className={cn(
                "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-surface text-foreground hover:border-primary/40 hover:bg-secondary"
              )}
            >
              {label}
            </Link>
          );
        }

        return (
          <button
            key={sem}
            type="button"
            onClick={() => onSelect?.(sem)}
            aria-pressed={active}
            className={cn(
              "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "border border-border bg-surface text-foreground hover:bg-secondary"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
