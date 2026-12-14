import React from "react";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { localizedContent, type SupportedLocale } from "@/data/translations";
import { partCategories } from "@/data/categories";
import { mediaAssets } from "@/data/media";
import { getPublicParts } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { PartCard } from "@/components/PartCard";

export function LocalizedSparePartsPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const parts = getPublicParts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.label, path: t.homePath },
    { name: t.nav[0].label, path: t.partsPath },
  ]);

  return (
    <div lang={t.htmlLang} className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs
          items={[
            { label: t.label, href: t.homePath },
            { label: t.nav[0].label },
          ]}
        />

        <div className="flex flex-col justify-between gap-4 border-b border-[#D0D7E2] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
              {t.partsPage.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
              {t.partsPage.h1}
            </h1>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              {t.partsPage.intro}
            </p>
          </div>
          <a
            href={t.whatsappPartsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#111418] hover:bg-[#C89D18]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>{t.partsPage.askCta}</span>
          </a>
        </div>
      </div>

      {/* Batu Caves Used Yard Banner */}
      <div className="rounded-md border border-[#D0D7E2] bg-[#F6F7F9] p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
              {t.partsPage.yardBannerEyebrow}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#111418]">
              {t.partsPage.yardBannerTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#374151]">
              {t.partsPage.yardBannerBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={t.whatsappPartsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>{t.partsPage.askCta}</span>
            </a>
            <a
              href={siteConfig.contacts.parts.phoneHref}
              className="inline-flex items-center gap-2 rounded border border-[#D0D7E2] bg-white px-4 py-3 text-sm font-semibold text-[#111418] hover:border-[#0B3B75] tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contacts.parts.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Featured Listed Parts */}
      {parts.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#111418] sm:text-3xl">
            {t.partsPage.listedHeading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {parts.map((part) => (
              <PartCard key={part.stockId} part={part} />
            ))}
          </div>
        </section>
      )}

      {/* 8 Categories */}
      <section className="space-y-5 border-t border-[#E2E6EC] pt-10">
        <h2 className="font-display text-2xl font-bold text-[#111418] sm:text-3xl">
          {t.partsPage.categoriesHeading}
        </h2>
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {partCategories.map((cat) => {
            const locCat = t.categories[cat.slug];
            return (
              <article key={cat.slug} className="group flex flex-col">
                <Link href={`/spare-parts/${cat.slug}/`} className="block">
                  <MediaFrame
                    src={mediaAssets[cat.slug]?.src}
                    alt={mediaAssets[cat.slug]?.alt || cat.name}
                    hasRealPhoto={Boolean(mediaAssets[cat.slug]?.hasRealPhoto)}
                    illustration={cat.illustration}
                    aspectClassName="aspect-[16/10]"
                  />
                </Link>
                <h3 className="mt-3 font-display text-xl font-bold text-[#111418]">
                  <Link href={`/spare-parts/${cat.slug}/`} className="group-hover:text-[#0B3B75] hover:underline">
                    {locCat?.shortName || cat.shortName}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-[#374151]">
                  {locCat?.sampleComponent || cat.commonComponents[0]}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2E6EC] pt-2.5 text-xs font-semibold">
                  <Link href={`/spare-parts/${cat.slug}/`} className="text-[#0B3B75] hover:underline">
                    {t.partsPage.viewEnglishLink}
                  </Link>
                  <a
                    href={t.whatsappPartsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#111418] hover:text-[#0B3B75] hover:underline"
                  >
                    {t.partsPage.askCta}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
