import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";

export const metadata: Metadata = {
  title: "Assignments & Solutions",
  description:
    "Download subject-wise AKTU college assignments and step-by-step assignment solution PDFs.",
  openGraph: {
    title: "Assignments & Solutions | Quantiqora",
    description:
      "Subject-wise assignments and solved PDFs for AKTU B.Tech semesters.",
  },
};

export default function AssignmentsPage() {
  return (
    <ResourcePageShell
      title="Subject-wise Assignments & Solutions"
      description="Browse sessional assignments and step-by-step solved assignment PDFs organized by semester, subject, and unit."
      breadcrumbLabel="Assignments"
      defaultCategory="assignments"
    />
  );
}
