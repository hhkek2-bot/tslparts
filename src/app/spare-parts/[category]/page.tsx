import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { getCategoryBySlug, partCategories } from "@/data/categories";
import { mediaAssets } from "@/data/media";
import { getPublicParts } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildPartsWhatsAppUrl } from "@/lib/contact";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { PartsCatalogueClient } from "@/components/PartsCatalogueClient";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return partCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    return buildPageMetadata({
      title: "Category Not Found",
      description: "Spare parts category not found.",
      path: `/spare-parts/${slug}/`,
      noIndex: true,
    });
  }
  const metaDesc = `${cat.summary} Used & replacement stock in Batu Caves, Selangor—WhatsApp Ah Ming across Malaysia.`;
  return buildPageMetadata({
    title: `Used ${cat.name} | Mini Excavator Parts Malaysia`,
    description: metaDesc.length > 158 ? `${cat.shortName}: used & replacement mini excavator parts in Batu Caves, Selangor. WhatsApp Ah Ming (+60 16-337 1616) across Malaysia.` : metaDesc,
    path: `/spare-parts/${cat.slug}/`,
  });
}

export default async function SparePartsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryParts = getPublicParts().filter(
    (p) => p.categorySlug === category.slug
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Spare Parts", path: "/spare-parts/" },
    { name: category.name, path: `/spare-parts/${category.slug}/` },
  ]);
  const faqJsonLd = buildFaqJsonLd(category.faqs);

  const whatsappUrl = buildPartsWhatsAppUrl({
    itemName: category.name,
    pageUrl: `/spare-parts/${category.slug}/`,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div>
        <Breadcrumbs
          items={[
            { label: "Spare Parts", href: "/spare-parts/" },
            { label: category.name },
          ]}
        />

        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
              Spare Parts Category · Batu Caves, Selangor
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              {category.name}
            </h1>
            <p className="text-sm leading-relaxed text-[#626A70] sm:text-base">
              {category.aiAnswerBlock}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {siteConfig.contacts.parts.contactName} for Stock</span>
              </a>
              <a
                href={siteConfig.contacts.parts.phoneHref}
                className="inline-flex items-center gap-2 rounded border border-[#DEDCD5] bg-[#F7F6F2] px-5 py-3 text-sm font-semibold text-[#111418] hover:border-[#111418] tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.contacts.parts.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={mediaAssets[category.slug]?.src}
              alt={mediaAssets[category.slug]?.alt || category.name}
              hasRealPhoto={Boolean(mediaAssets[category.slug]?.hasRealPhoto)}
              illustration={category.illustration}
              badgeText={mediaAssets[category.slug]?.caption}
            />
          </div>
        </div>
      </div>

      {/* Technical Fit & Checklist Grid */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            Typical Components Covered
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#111418]">
            {category.commonComponents.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0B422]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#D0D7E2] pt-3 text-xs text-[#525D6B]">
            Supported machine types: {category.supportedMachines.join(", ")}.
          </p>
        </div>

        <div className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white">
          <h2 className="font-display text-2xl font-bold uppercase text-white">
            What to Check Before Ordering
          </h2>
          <p className="mt-1 text-xs text-[#E2E8F0]">
            Sharing these details helps avoid wrong fitment across model series:
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
            {category.identificationChecklist.map((check) => (
              <li key={check} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]"
                  aria-hidden="true"
                />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Filtered Catalogue */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          {category.shortName} Stock &amp; Sourcing
        </h2>
        <Suspense fallback={<div className="p-6 text-sm text-[#626A70]">Loading...</div>}>
          <PartsCatalogueClient parts={categoryParts} lockedCategory={category} />
        </Suspense>
      </section>

      {/* Category FAQs */}
      {category.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            {category.shortName} Fitment &amp; Ordering FAQs
          </h2>
          <FaqAccordion items={category.faqs} />
        </section>
      )}
    </div>
  );
}
