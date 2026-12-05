import type { MetadataRoute } from "next";
import { absoluteSiteUrl, site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!site.url) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
