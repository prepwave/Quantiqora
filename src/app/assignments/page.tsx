import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "AKTU Subject-Wise Assignments & Solutions PDF",
  description:
    "Download subject-wise AKTU college assignments and step-by-step assignment solution PDFs organized by semester and unit.",
  keywords: [
    "AKTU Assignments PDF",
    "AKTU Solved Assignments",
    "B.Tech Assignment Solutions AKTU",
  ],
  alternates: { canonical: "/assignments" },
  ...buildSocialMetadata({
    url: "/assignments",
    title: "Assignments & Solutions | Quantiqora",
    description:
      "Subject-wise assignments and solved PDFs for AKTU B.Tech semesters.",
  }),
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
