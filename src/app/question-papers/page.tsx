import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "AKTU Question Papers (PYQs) — Semester & Branch Wise PDF",
  description:
    "Browse and download AKTU B.Tech previous year question papers (PYQs) by semester (1–8), branch (CSE, IT, ECE, ME, CE), year, and subject code with solution videos.",
  keywords: [
    "AKTU Question Papers",
    "AKTU PYQ PDF",
    "AKTU B.Tech Previous Year Papers",
    "AKTU Odd Even Sem Question Paper",
    "AKTU Solved PYQ",
  ],
  alternates: { canonical: "/question-papers" },
  ...buildSocialMetadata({
    url: "/question-papers",
    title: "AKTU Question Papers (PYQs) | Quantiqora",
    description:
      "Subject-wise and semester-wise AKTU previous year question papers with View & Download PDF support.",
  }),
};

export default function QuestionPapersPage() {
  return (
    <ResourcePageShell
      title="AKTU Previous Year Question Papers (PYQs)"
      description="Search and filter AKTU semester exam papers by subject name, subject code (e.g. BCS501), branch, and year. Includes solution videos where available."
      breadcrumbLabel="Question Papers"
      defaultCategory="question-paper"
      hideCategoryFilter={false}
    />
  );
}
