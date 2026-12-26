import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "AKTU Lecture Notes & Syllabus PDF — Unit-Wise Study Material",
  description:
    "Download AKTU semester-wise and unit-wise handwritten notes, typed notes, and official B.Tech syllabus PDFs for CSE, IT, ECE, EE, ME & CE on Quantiqora.",
  keywords: [
    "AKTU Notes PDF",
    "AKTU Handwritten Notes",
    "AKTU Syllabus PDF",
    "AKTU Unit Wise Notes",
    "B.Tech Semester Notes AKTU",
  ],
  alternates: { canonical: "/notes" },
  ...buildSocialMetadata({
    url: "/notes",
    title: "Lecture Notes & Syllabus | Quantiqora",
    description:
      "Unit-wise handwritten & typed AKTU notes plus branch-wise syllabus PDFs.",
  }),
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
