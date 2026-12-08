import React from "react";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Terms of Enquiry & Sale (Review Draft)",
  description: "Unpublished review draft terms of enquiry for TSL Parts & Machinery (M) Sdn Bhd.",
  path: "/terms/",
  noIndex: true,
});

export default function TermsDraftPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Terms of Enquiry (Review Draft)" }]} />

      <div className="rounded-md border border-amber-400 bg-amber-50 p-4 text-sm text-[#111418]">
        <strong>Unpublished Review Draft (Noindex):</strong> This page is a draft template awaiting management confirmation before publication.
      </div>

      <h1 className="font-display text-4xl font-extrabold uppercase text-[#111418]">
        Terms of Enquiry &amp; Quotation (Review Draft)
      </h1>

      <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-4 text-sm leading-relaxed text-[#626A70]">
        <p>
          <strong className="text-[#111418]">1. Quotations &amp; Availability:</strong> Listings and category information on this website are for reference and enquiry. Stock availability, final pricing, condition notes, delivery charges, and applicable warranty terms are confirmed on your written quotation from {siteConfig.legalName}.
        </p>
        <p>
          <strong className="text-[#111418]">2. Fitment Verification:</strong> Buyers are responsible for confirming dimensions, part numbers, and serial plate checks prior to dispatch.
        </p>
        <p>
          <strong className="text-[#111418]">3. To Confirm Before Launch:</strong> Insert approved payment, collection, freight, inspection, and return policies as issued on company invoices.
        </p>
      </div>
    </div>
  );
}
