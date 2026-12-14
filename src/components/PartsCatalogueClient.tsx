import React from "react";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { partCategories, type PartCategory } from "@/data/categories";
import { mediaAssets } from "@/data/media";
import type { PartRecord } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildPartsWhatsAppUrl } from "@/lib/contact";
import { PartCard } from "./PartCard";
import { MediaFrame } from "./MediaFrame";

interface PartsCatalogueClientProps {
  parts: PartRecord[];
  lockedCategory?: PartCategory;
}

export function PartsCatalogueClient({
  parts,
  lockedCategory,
}: PartsCatalogueClientProps) {
  const quickWhatsAppUrl = buildPartsWhatsAppUrl({
    itemName: lockedCategory?.name || "Used & Replacement Mini Excavator Spare Parts",
    pageUrl: lockedCategory ? `/spare-parts/${lockedCategory.slug}/` : "/spare-parts/",
  });

  return (
    <div className="space-y-12">
      {/* Direct Batu Caves Used-Parts Yard Callout */}
      <div className="rounded-md border border-[#D0D7E2] bg-[#F6F7F9] p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
              Batu Caves Used Parts Yard · Walk-In &amp; WhatsApp
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              {lockedCategory
                ? `Looking for Used or Replacement ${lockedCategory.shortName}?`
                : "Most Used Parts Are Matched Directly From Our Yard Shelves"}
            </h2>
            <p className="text-sm leading-relaxed text-[#374151]">
              Because used original components come from dismantled machines in varied models and years, only selected highlights are listed online. Walk in to match your sample at Batu Caves or WhatsApp Ah Ming directly to check live shelf stock.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Ah Ming</span>
            </a>
            <a
              href={siteConfig.contacts.parts.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-[#D0D7E2] bg-white px-4 py-3 text-sm font-semibold text-[#111418] hover:border-[#0B3B75] tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contacts.parts.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Featured Listed Items */}
      {parts.length > 0 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418] sm:text-3xl">
              {lockedCategory
                ? `Featured ${lockedCategory.shortName} Listings`
                : "Featured Spare Parts Listings"}
            </h2>
            <a
              href={siteConfig.webstore.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#0B3B75] hover:underline"
            >
              Open Online Store →
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {parts.map((part) => (
              <PartCard key={part.stockId} part={part} />
            ))}
          </div>
        </div>
      )}

      {/* 8 Segregated Excavator Spare-Part Systems */}
      {!lockedCategory && (
        <div className="space-y-5 border-t border-[#E2E6EC] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418] sm:text-3xl">
              Browse by Excavator Component System
            </h2>
            <Link
              href="/excavator-parts-categories/"
              className="text-sm font-semibold text-[#0B3B75] hover:underline"
            >
              Full Fitment Reference Table →
            </Link>
          </div>

          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {partCategories.map((cat) => (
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
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-[#111418]">
                  <Link
                    href={`/spare-parts/${cat.slug}/`}
                    className="group-hover:text-[#0B3B75] hover:underline"
                  >
                    {cat.shortName}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-[#374151]">
                  {cat.commonComponents.slice(0, 2).join(" · ")}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2E6EC] pt-2.5 text-xs font-semibold">
                  <Link
                    href={`/spare-parts/${cat.slug}/`}
                    className="text-[#0B3B75] hover:underline"
                  >
                    View System →
                  </Link>
                  <a
                    href={buildPartsWhatsAppUrl({
                      itemName: cat.name,
                      pageUrl: `/spare-parts/${cat.slug}/`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#111418] hover:text-[#0B3B75] hover:underline"
                  >
                    WhatsApp Ah Ming
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
