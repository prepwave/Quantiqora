import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Panel",
  description:
    "Quantiqora Admin Panel — Add subjects, unit-wise Google Drive PDFs, and YouTube lecture/solution video links.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Admin" }]} />
      <AdminDashboard />
    </div>
  );
}
