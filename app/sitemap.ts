import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/how-it-works",
    "/screenshots",
    "/download",
    "/whats-new",
    "/privacy",
    "/about",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "/download" || route === "/whats-new" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
