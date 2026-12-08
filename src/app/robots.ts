import type { MetadataRoute } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW_NOINDEX) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Google-Extended",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "*",
        ],
        allow: "/",
        disallow: ["/privacy/", "/terms/", "/design-samples/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
