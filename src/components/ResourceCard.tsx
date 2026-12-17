import { BookMarked, Calendar, FileText, Layers } from "lucide-react";
import { CATEGORY_META, type Resource } from "@/data/resources";
import { PDFActionButtons } from "./PDFActionButtons";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const categoryInfo = CATEGORY_META[resource.category];

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
              {categoryInfo.shortLabel}
            </span>
            {resource.subCategory && (
              <span className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-muted">
                {resource.subCategory}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
            <span>{resource.subjectCode}</span>
            <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold text-primary">
              {resource.year}
            </span>
          </span>
        </div>

        <h3 className="text-base font-bold leading-snug text-foreground">
          {resource.title}
        </h3>

        <p className="mt-1.5 text-xs font-medium text-primary">
          {resource.subject} &bull; {resource.branch}
        </p>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {resource.description}
        </p>

        <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 text-xs text-muted">
          <div className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <dt className="sr-only">Semester</dt>
            <dd>Sem {resource.semester}</dd>
          </div>
          <div className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <dt className="sr-only">Year</dt>
            <dd>{resource.year}</dd>
          </div>
          {resource.unit && (
            <div className="inline-flex items-center gap-1">
              <BookMarked className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <dt className="sr-only">Unit</dt>
              <dd>{resource.unit}</dd>
            </div>
          )}
          <div className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <dt className="sr-only">University</dt>
            <dd>
              {resource.university} &bull; {resource.fileType}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 pt-2">
        <PDFActionButtons resource={resource} />
      </div>
    </article>
  );
}
