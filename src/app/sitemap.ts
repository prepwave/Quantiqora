import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const HIGH_PRIORITY_ROUTES = new Set([
  "/question-papers",
  "/notes",
  "/quantum",
  "/prepwave-special",
  "/important-questions",
  "/assignments",
]);

const LEGAL_ROUTES = new Set([
  "/privacy-policy",
  "/terms",
  "/cookies",
  "/takedown",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/question-papers",
    "/notes",
    "/quantum",
    "/prepwave-special",
    "/important-questions",
    "/assignments",
    "/about",
    "/contact",
    "/takedown",
    "/privacy-policy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => {
    let priority = 0.7;
    if (route === "") priority = 1.0;
    else if (HIGH_PRIORITY_ROUTES.has(route)) priority = 0.9;
    else if (LEGAL_ROUTES.has(route)) priority = 0.5;

    return {
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency:
        route === "" || HIGH_PRIORITY_ROUTES.has(route) ? "daily" : "monthly",
      priority,
    };
  });
}
