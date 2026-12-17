import { Suspense } from "react";
import type { ResourceCategory } from "@/data/resources";
import { Breadcrumbs } from "./Breadcrumbs";
import { ResourceExplorer } from "./ResourceExplorer";

interface ResourcePageShellProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  defaultCategory: ResourceCategory | "all";
  hideCategoryFilter?: boolean;
}

function ExplorerFallback() {
  return (
    <div className="space-y-4">
      <div className="h-11 w-full animate-pulse rounded-xl bg-secondary/60" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-56 animate-pulse rounded-2xl border border-border bg-surface"
          />
        ))}
      </div>
    </div>
  );
}

export function ResourcePageShell({
  title,
  description,
  breadcrumbLabel,
  defaultCategory,
  hideCategoryFilter = true,
}: ResourcePageShellProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: breadcrumbLabel }]} />

      <header className="mb-8 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      </header>

      <Suspense fallback={<ExplorerFallback />}>
        <ResourceExplorer
          defaultCategory={defaultCategory}
          hideCategoryFilter={hideCategoryFilter}
        />
      </Suspense>
    </div>
  );
}
