import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const RESOURCE_LINKS = [
  { href: "/question-papers", label: "Question Papers (PYQs)" },
  { href: "/notes", label: "Lecture Notes & Syllabus" },
  { href: "/quantum", label: "Quantum Solutions" },
  { href: "/prepwave-special", label: "PrepWave Special (Video + PDF)" },
  { href: "/important-questions", label: "Important Questions" },
  { href: "/assignments", label: "Assignments" },
];

const PLATFORM_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Quantiqora" },
  { href: "/contact", label: "Contact & Contribute" },
  { href: "/admin", label: "Admin Panel" },
  { href: "/notes?semester=1", label: "1st Year Resources" },
  { href: "/question-papers?semester=5", label: "5th Sem PYQs" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-bold text-primary"
            >
              <BrandLogo className="h-8 w-8" />
              <span className="text-lg font-extrabold tracking-tight">
                Quantiqora
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              Your Complete Exam Preparation Hub. AKTU PYQs, Quantum
              solutions, unit-wise notes, syllabus, and video solutions — sab ek
              jagah.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>100% Free &amp; Open Access</span>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
              Study Resources
            </h2>
            <ul className="space-y-2 text-sm">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h2>
            <ul className="space-y-2 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Reach Out
            </h2>
            <p className="text-sm text-muted">
              Notes, PYQs ya Quantum PDFs share karna chahte hain? Contribute to
              help fellow AKTU students.
            </p>
            <div className="space-y-2 text-sm text-muted">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <Link
                  href="/contact"
                  className="font-medium text-primary hover:underline"
                >
                  Send a Message / Contribute
                </Link>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Lucknow / AKTU Student Community</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Quantiqora. Built for students, by
            students.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-primary hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary hover:underline">
              Terms &amp; Copyright
            </Link>
            <Link href="/cookies" className="hover:text-primary hover:underline">
              Cookie Policy
            </Link>
            <Link href="/takedown" className="hover:text-primary hover:underline">
              Copyright Takedown
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
