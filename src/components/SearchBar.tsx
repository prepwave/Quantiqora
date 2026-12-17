"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  className?: string;
  size?: "md" | "lg";
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search subject, code (e.g. BCS501), year, or semester...",
  className,
  size = "md",
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={cn("relative w-full", className)}
    >
      <label htmlFor="resource-search-input" className="sr-only">
        Search study resources
      </label>
      <Search
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted",
          size === "lg" ? "left-4 h-5 w-5" : "left-3.5 h-4 w-4"
        )}
        aria-hidden="true"
      />
      <input
        id="resource-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border border-border bg-surface text-foreground placeholder:text-muted/80 transition-colors focus:border-primary focus:outline-none",
          size === "lg"
            ? "h-13 pl-12 pr-24 text-base shadow-sm"
            : "h-11 pl-10 pr-10 text-sm"
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search query"
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:bg-secondary hover:text-foreground",
            size === "lg" && onSubmit ? "right-20" : "right-2.5"
          )}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
      {size === "lg" && onSubmit && (
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Search
        </button>
      )}
    </form>
  );
}
