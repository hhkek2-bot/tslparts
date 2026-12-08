import React, { Suspense } from "react";
import Link from "next/link";
import { Camera } from "lucide-react";
import { getPublicParts } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PartsCatalogueClient } from "@/components/PartsCatalogueClient";

export const metadata = buildPageMetadata({
  title: "Spare Parts Catalogue | Mini Excavator & Machinery Parts",
  description:
    "Browse mini excavator spare parts by category, part number, brand or condition. Hydraulic pumps, final drives, engines, undercarriage, cylinders and buckets from Batu Caves, Selangor.",
  path: "/spare-parts/",
});

export default function SparePartsPage() {
  const parts = getPublicParts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Spare Parts", path: "/spare-parts/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumbs items={[{ label: "Spare Parts" }]} />

      <div className="flex flex-col justify-between gap-4 border-b border-[#D0D7E2] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
            Parts Desk · {siteConfig.contacts.parts.contactName} ({siteConfig.contacts.parts.phoneDisplay})
          </p>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Mini Excavator &amp; Machinery Spare Parts
          </h1>
          <p className="text-sm leading-relaxed text-[#525D6B] sm:text-base">
            Used, reconditioned, and replacement spare parts with clear condition, fit verification, and direct quotation. {siteConfig.coverageStatements.partsEnquiryHeadline}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 lg:shrink-0">
          <Link
            href="/excavator-parts-categories/"
            className="inline-flex shrink-0 items-center gap-2 rounded border border-[#0B3B75] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#0B3B75] hover:bg-[#F1F4F8]"
          >
            <span>Parts &amp; Equipment Segregation</span>
          </Link>
          <Link
            href="/find-my-part/"
            className="inline-flex shrink-0 items-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#111418] hover:bg-[#C89D18]"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>Send Photo to Identify Part</span>
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="rounded-md border border-[#DEDCD5] bg-white p-8 text-sm text-[#626A70]">
              Loading spare parts catalogue...
            </div>
          }
        >
          <PartsCatalogueClient parts={parts} />
        </Suspense>
      </div>
    </div>
  );
}
