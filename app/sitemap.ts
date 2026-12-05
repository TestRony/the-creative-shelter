import type { MetadataRoute } from "next";
import { projectPath, projects } from "@/content/projects";
import { absolutePageUrl, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];

  return [
    { url: absolutePageUrl("/") },
    ...projects.map(({ slug }) => ({ url: absolutePageUrl(projectPath(slug)) })),
  ];
}
