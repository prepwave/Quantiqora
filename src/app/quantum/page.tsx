import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "AKTU Quantum Series & Unit-Wise Solutions PDF",
  description:
    "AKTU Quantum series PDFs, unit-wise solved answers, and explanation-based exam preparation guides across all B.Tech semesters on Quantiqora.",
  keywords: [
    "AKTU Quantum PDF",
    "AKTU Quantum Series Download",
    "AKTU Quantum Solutions",
    "B.Tech Quantum All Semesters",
  ],
  alternates: { canonical: "/quantum" },
  ...buildSocialMetadata({
    url: "/quantum",
    title: "Quantum Solutions | Quantiqora",
    description:
      "Subject-wise and unit-wise AKTU Quantum book solutions and solved papers.",
  }),
};

export default function QuantumPage() {
  return (
    <ResourcePageShell
      title="AKTU Quantum Series & Solutions"
      description="Subject-wise and unit-wise Quantum PDFs, solved question papers, and concise exam explanations for fast last-minute revision."
      breadcrumbLabel="Quantum Solutions"
      defaultCategory="quantum"
    />
  );
}
