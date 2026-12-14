import type { MetadataRoute } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL } from "@/data/site";
import { partCategories } from "@/data/categories";
import { verifiedParts } from "@/data/parts";
import { verifiedMachines } from "@/data/machines";
import { blogArticles } from "@/data/blogs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW_NOINDEX) {
    return [];
  }

  const now = new Date();

  const staticRoutes = [
    "/",
    "/spare-parts/",
    "/excavator-parts-categories/",
    "/used-mini-excavators/",
    "/mini-excavator-repair/",
    "/mini-excavator-rental/",
    "/blog/",
    "/delivery/",
    "/warranty-returns/",
    "/about/",
    "/contact/",
    "/ms/",
    "/ms/spare-parts/",
    "/ms/used-mini-excavators/",
    "/zh/",
    "/zh/spare-parts/",
    "/zh/used-mini-excavators/",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : route === "/spare-parts/" ? 0.9 : 0.8,
  }));

  partCategories.forEach((cat) => {
    entries.push({
      url: `${SITE_URL}/spare-parts/${cat.slug}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  });

  // Strictly exclude sample/dev records from production sitemap
  verifiedParts
    .filter((p) => !p.isSample)
    .forEach((part) => {
      entries.push({
        url: `${SITE_URL}/parts/${part.slug}/`,
        lastModified: new Date(part.updatedAt),
        changeFrequency: "weekly",
        priority: 0.75,
      });
    });

  verifiedMachines
    .filter((m) => !m.isSample)
    .forEach((machine) => {
      entries.push({
        url: `${SITE_URL}/machines/${machine.slug}/`,
        lastModified: new Date(machine.updatedAt),
        changeFrequency: "weekly",
        priority: 0.75,
      });
    });

  blogArticles.forEach((article) => {
    entries.push({
      url: `${SITE_URL}/blog/${article.slug}/`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  return entries;
}
