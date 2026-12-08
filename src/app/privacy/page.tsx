import React from "react";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy Policy (Review Draft)",
  description: "Unpublished review draft privacy policy for TSL Parts & Machinery (M) Sdn Bhd.",
  path: "/privacy/",
  noIndex: true,
});

export default function PrivacyDraftPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Privacy Policy (Review Draft)" }]} />

      <div className="rounded-md border border-amber-400 bg-amber-50 p-4 text-sm text-[#111418]">
        <strong>Unpublished Review Draft (Noindex):</strong> This page is a draft template awaiting management approval and Malaysia PDPA details before publication.
      </div>

      <h1 className="font-display text-4xl font-extrabold uppercase text-[#111418]">
        Privacy Policy (Review Draft)
      </h1>

      <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-4 text-sm leading-relaxed text-[#626A70]">
        <p>
          This website is operated for <strong className="text-[#111418]">{siteConfig.legalName}</strong> ({siteConfig.address.full}).
        </p>
        <p>
          <strong className="text-[#111418]">1. Information You Share via Enquiries:</strong> When you initiate a WhatsApp message or email from this website, your message is handled directly in WhatsApp or your email client. This website does not maintain user accounts or sell browsing profiles.
        </p>
        <p>
          <strong className="text-[#111418]">2. Local Browser Storage:</strong> The Parts Enquiry List feature stores your selected items in your browser&apos;s local storage so you can compile a quotation list.
        </p>
        <p>
          <strong className="text-[#111418]">3. To Confirm Before Launch:</strong> Insert final PDPA contact officer details, data retention period, and any analytics consent disclosures once analytics tools are configured.
        </p>
      </div>
    </div>
  );
}
