import type { MetadataRoute } from "next";
import { infoPages } from "@/config/infoPages";
import { homePage, landingPages } from "@/config/pages";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority });
  return [
    entry(homePage.path, 1),
    ...landingPages.map(({ path }) => entry(path, 0.8)),
    ...Object.values(infoPages).map(({ path }) => entry(path, 0.3)),
  ];
}
