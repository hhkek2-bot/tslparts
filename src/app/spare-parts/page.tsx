import React, { Suspense } from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { getPublicParts } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PartsCatalogueClient } from "@/components/PartsCatalogueClient";

export const metadata = buildPageMetadata({
  title: "Used Mini Excavator Spare Parts Malaysia",
  description:
    "Used original & replacement mini excavator spare parts in Batu Caves, Selangor. Hydraulic pumps, final drives, engines & tracks across Malaysia.",
  path: "/spare-parts/",
  hreflangBase: "spare-parts",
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
            Used &amp; Replacement Parts · {siteConfig.contacts.parts.contactName} ({siteConfig.contacts.parts.phoneDisplay})
          </p>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Used Mini Excavator &amp; Machinery Spare Parts
          </h1>
          <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
            Used original dismantled components alongside new replacement parts from our Batu Caves yard. Most used parts are matched directly on our shelves—{siteConfig.coverageStatements.partsEnquiryHeadline}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 lg:shrink-0">
          <Link
            href="/excavator-parts-categories/"
            className="inline-flex shrink-0 items-center gap-2 rounded border border-[#0B3B75] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#0B3B75] hover:bg-[#F1F4F8]"
          >
            <span>8 Spare Part Systems</span>
          </Link>
          <a
            href={siteConfig.contacts.parts.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#111418] hover:bg-[#C89D18]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Ah Ming</span>
          </a>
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
