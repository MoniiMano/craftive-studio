import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/work", "/contact"].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.siteUrl}/work/${project.slug}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
