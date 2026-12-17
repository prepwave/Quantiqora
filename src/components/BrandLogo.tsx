import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect width="64" height="64" rx="16" fill="#064E3B" />
      <circle cx="30" cy="30" r="15" stroke="#FFFDF2" strokeWidth="5.5" />
      <path
        d="M36 36L48 48"
        stroke="#E9A23B"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="46" cy="18" r="4" fill="#E9A23B" />
    </svg>
  );
}
