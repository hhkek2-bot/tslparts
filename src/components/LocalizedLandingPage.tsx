import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizedContent, type SupportedLocale } from "@/data/translations";
import { mediaAssets } from "@/data/media";
import { partCategories } from "@/data/categories";
import { getPublicParts } from "@/data/parts";
import { getPublicMachines } from "@/data/machines";
import { blogArticles } from "@/data/blogs";
import { buildFaqJsonLd } from "@/lib/seo";
import { PartCard } from "@/components/PartCard";
import { MachineCard } from "@/components/MachineCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export function LocalizedLandingPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const publicParts = getPublicParts();
  const publicMachines = getPublicMachines();
  const featuredGuides = blogArticles.slice(0, 3);
  const faqJsonLd = buildFaqJsonLd(t.faqs);

  return (
    <div lang={t.htmlLang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative min-h-[480px] overflow-hidden bg-[#111418] text-white lg:min-h-[540px]">
        {mediaAssets.heroExcavator.src && (
          <Image
            src={mediaAssets.heroExcavator.src}
            alt={mediaAssets.heroExcavator.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right md:object-center"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111418]/90 via-[#111418]/55 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[480px] max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:min-h-[540px]">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E0B422] sm:text-sm">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              {t.hero.h1}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#F1F5F9] sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={t.whatsappPartsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded bg-[#E0B422] px-7 py-3.5 text-base font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
              >
                {t.hero.primaryCta}
              </a>
              <Link
                href={t.machinesPath}
                className="inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/50 underline-offset-8 transition-colors hover:decoration-[#E0B422]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Spare Parts by Category */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#111418] sm:text-4xl">
                {t.partsSection.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
                {t.partsSection.intro}
              </p>
            </div>
            <Link
              href={t.partsPath}
              className="shrink-0 text-sm font-semibold text-[#0B3B75] hover:underline"
            >
              {t.partsSection.viewAll}
            </Link>
          </div>

          <div className="mt-9 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {partCategories.map((cat) => {
              const media = mediaAssets[cat.slug];
              const locCat = t.categories[cat.slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/spare-parts/${cat.slug}/`}
                  className="group block min-w-0"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                    {media?.src && (
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#111418] group-hover:text-[#0B3B75]">
                    {locCat?.shortName || cat.shortName}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-[#525D6B]">
                    {locCat?.sampleComponent || cat.commonComponents[0]}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Stock & Workshop */}
      <section className="bg-[#F6F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-16 px-4 sm:px-6">
          {publicParts.length > 0 && (
            <div>
              <div className="flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold text-[#111418]">
                  {t.featuredPartsHeading}
                </h2>
                <Link href={t.partsPath} className="text-sm font-semibold text-[#0B3B75] hover:underline">
                  {t.partsSection.viewAll}
                </Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {publicParts.slice(0, 6).map((part) => (
                  <PartCard key={part.stockId} part={part} />
                ))}
              </div>
            </div>
          )}

          {publicMachines.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold text-[#111418]">
                  {t.machinesSection.heading}
                </h2>
                <Link href={t.machinesPath} className="text-sm font-semibold text-[#0B3B75] hover:underline">
                  {t.machinesSection.viewAll}
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {publicMachines.slice(0, 3).map((machine) => (
                  <MachineCard key={machine.stockId} machine={machine} />
                ))}
              </div>
            </div>
          )}

          {/* Batu Caves Workshop */}
          <div className="grid items-center gap-10 border-t border-[#E2E6EC] pt-14 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#111418] sm:text-4xl">
                {t.workshopSection.heading}
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                {t.workshopSection.body}
              </p>
              <div className="flex flex-wrap gap-6 pt-1 text-base font-semibold">
                <Link
                  href="/mini-excavator-repair/"
                  className="text-[#0B3B75] hover:underline"
                >
                  {t.workshopSection.repairLink}
                </Link>
                <Link
                  href="/mini-excavator-rental/"
                  className="text-[#111418] hover:text-[#0B3B75] hover:underline"
                >
                  {t.workshopSection.rentalLink}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded bg-white">
                {mediaAssets.workshopBay.src && (
                  <Image
                    src={mediaAssets.workshopBay.src}
                    alt={mediaAssets.workshopBay.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides & Blog */}
      <section className="border-t border-[#E2E6EC] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111418]">
              {t.guidesSection.heading}
            </h2>
            <Link href="/blog/" className="text-sm font-semibold text-[#0B3B75] hover:underline">
              {t.guidesSection.viewAll}
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}/`}
                className="group block space-y-2.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                  <Image
                    src={guide.coverImage}
                    alt={guide.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
                  {guide.category}
                </p>
                <h3 className="font-display text-xl font-bold leading-snug text-[#111418] group-hover:text-[#0B3B75]">
                  {guide.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions (Single Lean Column) */}
      <section className="border-t border-[#E2E6EC] bg-[#F6F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111418]">
              {t.faqHeading}
            </h2>
            <div className="mt-6">
              <FaqAccordion items={t.faqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
