import type { Metadata } from "next";
import { ResourcePageShell } from "@/components/ResourcePageShell";
import { buildSocialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "AKTU Important Questions & Exam Question Banks",
  description:
    "AKTU unit-wise important questions, 2-mark short-answer banks, and 7/10-mark long-answer exam preparation guides for B.Tech students.",
  keywords: [
    "AKTU Important Questions",
    "AKTU Most Important Questions PDF",
    "AKTU 2 Marks Questions",
    "AKTU Exam Preparation",
  ],
  alternates: { canonical: "/important-questions" },
  ...buildSocialMetadata({
    url: "/important-questions",
    title: "Important Questions | Quantiqora",
    description:
      "Exam-focused short and long-answer important questions for AKTU students.",
  }),
};

export default function ImportantQuestionsPage() {
  return (
    <ResourcePageShell
      title="Important Questions & Exam Banks"
      description="Unit-wise high-weightage questions categorized into Short Answer (2-mark) and Long Answer (7/10-mark) formats for focused AKTU prep."
      breadcrumbLabel="Important Questions"
      defaultCategory="important-questions"
    />
  );
}
