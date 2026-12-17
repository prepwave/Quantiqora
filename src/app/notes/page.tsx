import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";

export const metadata: Metadata = {
  title: "Lecture Notes & Syllabus",
  description:
    "Download AKTU semester-wise and unit-wise handwritten notes, typed notes, and official B.Tech syllabus PDFs on Quantiqora.",
  openGraph: {
    title: "Lecture Notes & Syllabus | Quantiqora",
    description:
      "Unit-wise handwritten & typed AKTU notes plus branch-wise syllabus PDFs.",
  },
};

export default function NotesPage() {
  return (
    <ResourcePageShell
      title="Semester & Unit-wise Lecture Notes"
      description="Access handwritten and typed AKTU study notes organized by semester, branch, and unit — plus official university syllabus PDFs."
      breadcrumbLabel="Notes"
      defaultCategory="notes"
      hideCategoryFilter={false}
    />
  );
}
