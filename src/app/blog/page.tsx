import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogArticles } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Practical Guides & Blog | Mini Excavator Parts & Buying Tips",
  description:
    "Straightforward guides from TSL Parts & Machinery on measuring rubber tracks, identifying spare parts from photos, inspecting used mini excavators, and parts delivery across Malaysia.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides & Blog", path: "/blog/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6EC] pb-8 lg:flex-row lg:items-end">
        <div>
          <Breadcrumbs items={[{ label: "Guides & Blog" }]} />
          <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
            {siteConfig.shortName} · Batu Caves, Selangor
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Practical Guides &amp; Tips
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#374151]">
            Straightforward reference guides for machine owners, mechanics, and contractors across Malaysia.
          </p>
        </div>

        <a
          href={siteConfig.contacts.parts.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded bg-[#E0B422] px-6 py-3 text-sm font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
        >
          WhatsApp Ah Ming ({siteConfig.contacts.parts.phoneDisplay})
        </a>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}/`}
            className="group block space-y-3"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#0B3B75]">
              <span>{article.category}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#525D6B]">{article.readTime}</span>
            </div>
            <h2 className="font-display text-2xl font-bold leading-snug text-[#111418] group-hover:text-[#0B3B75]">
              {article.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#374151]">{article.summary}</p>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B75]">
              <span>Read Guide</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
