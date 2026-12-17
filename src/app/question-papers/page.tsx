import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";

export const metadata: Metadata = {
  title: "AKTU Question Papers (PYQs)",
  description:
    "Browse AKTU B.Tech previous year question papers (PYQs) by semester, branch, year, and subject code with PDF download and solution video links.",
  openGraph: {
    title: "AKTU Question Papers (PYQs) | Quantiqora",
    description:
      "Subject-wise and semester-wise AKTU previous year question papers with View & Download PDF support.",
  },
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
