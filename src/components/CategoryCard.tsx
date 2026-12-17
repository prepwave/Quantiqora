import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  href: string;
  count: number;
  icon: LucideIcon;
  badge?: string;
}

export function CategoryCard({
  title,
  description,
  href,
  count,
  icon: Icon,
  badge,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          {badge ? (
            <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-semibold text-foreground">
              {badge}
            </span>
          ) : (
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
              {count} {count === 1 ? "item" : "items"}
            </span>
          )}
        </div>
        <h3 className="text-base font-bold text-foreground group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {description}
        </p>
      </div>
      <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        <span>Browse</span>
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
