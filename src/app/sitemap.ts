import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://quantiqora.push9338.workers.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/question-papers",
    "/notes",
    "/quantum",
    "/important-questions",
    "/assignments",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
