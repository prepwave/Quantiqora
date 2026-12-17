import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";

export const metadata: Metadata = {
  title: "Quantum Solutions",
  description:
    "AKTU Quantum series PDFs, unit-wise solved answers, and explanation-based exam preparation guides on Quantiqora.",
  openGraph: {
    title: "Quantum Solutions | Quantiqora",
    description:
      "Subject-wise and unit-wise AKTU Quantum book solutions and solved papers.",
  },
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
