import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PrepWaveSpecialClient } from "@/components/PrepWaveSpecialClient";

export const metadata: Metadata = {
  title: "PrepWave Special — Video + PYQ Solutions, Notes & Important PDFs",
  description:
    "Exclusive PrepWave YouTube class notes, PYQ solutions, and important exam PDFs paired directly with video lectures. Free & Direct UPI access.",
  keywords: [
    "PrepWave Special",
    "PrepWave Notes PDF",
    "PrepWave PYQ Solutions",
    "AKTU PrepWave",
    "CBSE Class 10 Maths PrepWave",
  ],
  alternates: { canonical: "/prepwave-special" },
  openGraph: {
    url: "/prepwave-special",
    title: "PrepWave Special — PYQ Solutions, Notes & PDFs | Quantiqora",
    description:
      "YouTube lectures paired with related study content, PYQ solutions, and downloadable PDFs.",
  },
};

export default function PrepWaveSpecialPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "PrepWave Special" }]} />
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          PrepWave Special — Video + Notes &amp; PYQ PDFs
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Har PrepWave YouTube class ke saath uska related study content, PYQ
          solutions aur important PDFs ek jagah. Paid PDFs seedha{" "}
          <strong className="text-foreground">Direct UPI</strong> (zero
          intermediary) se unlock karein.
        </p>
      </div>
      <PrepWaveSpecialClient />
    </div>
  );
}
