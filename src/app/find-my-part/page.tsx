import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FindMyPartClient } from "@/components/FindMyPartClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Send Part Photo | WhatsApp Parts Enquiry",
  description:
    "Not sure of the spare part number? Snap 3 quick photos on your phone and WhatsApp Ah Ming (+60 16-337 1616). Parts enquiries welcome across Malaysia including Sabah and Sarawak.",
  path: "/find-my-part/",
});

export default function FindMyPartPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Send Part Photo", path: "/find-my-part/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Send Part Photo" }]} />
        <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75] tabular-nums">
          Spare Parts · {siteConfig.contacts.parts.contactName} ({siteConfig.contacts.parts.phoneDisplay})
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          Not Sure of the Part Number? Send Us a Photo
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#374151]">
          You don&apos;t need to guess part codes. Snap a few photos on your phone and send them to Ah Ming on WhatsApp—we check stock and reply directly. {siteConfig.coverageStatements.partsEnquiryHeadline}
        </p>
      </div>

      <FindMyPartClient />
    </div>
  );
}
