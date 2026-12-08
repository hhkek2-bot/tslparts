import React, { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FindMyPartClient } from "@/components/FindMyPartClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Find My Part | Photo Part Identification & Trade Quotation",
  description:
    "Not sure of the spare part number? Send your machine model, symptoms or 3 quick photos to Ah Ming on WhatsApp. Parts enquiries welcome across Malaysia including Sabah and Sarawak.",
  path: "/find-my-part/",
});

export default function FindMyPartPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Find My Part", path: "/find-my-part/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Find My Part" }]} />
        <p className="text-xs font-bold uppercase tracking-widest text-[#525D6B]">
          Parts Identification &amp; Sourcing · {siteConfig.contacts.parts.contactName} ({siteConfig.contacts.parts.phoneDisplay})
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          Find My Part or Request a Trade Quotation
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#374151] sm:text-base">
          Know the part number, or only have a broken component on site? Fill in what you know below—leave unknown details blank—and continue directly in WhatsApp with Ah Ming. {siteConfig.coverageStatements.partsEnquiryHeadline}
        </p>
        <p className="mt-2 text-sm text-[#374151]">
          Prefer instant automated lookup?{" "}
          <a
            href={siteConfig.webstore.aiAgentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4 hover:text-[#111418]"
          >
            Ask {siteConfig.webstore.aiAgentLabel} →
          </a>
        </p>
      </div>

      <Suspense fallback={<div className="p-6 text-sm text-[#525D6B]">Loading form...</div>}>
        <FindMyPartClient />
      </Suspense>
    </div>
  );
}
