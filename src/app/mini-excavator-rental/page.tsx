import React from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { ServiceEnquiryClient } from "@/components/ServiceEnquiryClient";

export const metadata = buildPageMetadata({
  title: "Mini Excavator Rental | Availability & Job Enquiry",
  description:
    "Enquire about mini excavator rental availability from TSL Parts & Machinery in Batu Caves, Selangor. Share your job scope, site location and dates for a quotation.",
  path: "/mini-excavator-rental/",
});

export default function MiniExcavatorRentalPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Rental", path: "/mini-excavator-rental/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Mini Excavator Rental" }]} />
        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
              Rental Enquiries · {siteConfig.locationShort}
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Mini Excavator Rental
            </h1>
            <p className="text-sm leading-relaxed text-[#626A70] sm:text-base">
              Need a compact excavator for trenching, site clearing, drainage, or tight-access work? Share your intended job, site location, and dates so our office can confirm unit availability and mobilisation transport.
            </p>
            <p className="text-xs text-[#626A70]">
              {siteConfig.coverageStatements.rentalMobilisation.detail}
            </p>
          </div>
          <div className="lg:col-span-5">
            <MediaFrame
              src={mediaAssets.machinePlaceholder.src}
              alt={mediaAssets.machinePlaceholder.alt}
              hasRealPhoto={mediaAssets.machinePlaceholder.hasRealPhoto}
              illustration={mediaAssets.machinePlaceholder.illustration}
              badgeText="Rental unit specs confirmed per booking"
            />
          </div>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#111418]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              How Availability &amp; Rates Are Confirmed
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[#626A70]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>
                <strong className="text-[#111418]">Machine Class &amp; Attachments:</strong> Tell us your access width and required bucket or attachment type.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>
                <strong className="text-[#111418]">Rates, Transport &amp; Terms:</strong> Rental rates, low-loader mobilisation, operator availability (if needed), and deposit terms are confirmed directly on your quotation.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">
            Information to Prepare
          </h2>
          <ul className="space-y-2 text-sm text-[#E2E8F0]">
            <li>• Site location and access clearance (gate width / overhead limit)</li>
            <li>• Start date and estimated rental duration</li>
            <li>• Type of work (trenching, earthmoving, demolition, landscaping)</li>
            <li>• Whether you are arranging your own transport or need a delivery quote</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          Check Rental Availability
        </h2>
        <ServiceEnquiryClient mode="rental" />
      </section>
    </div>
  );
}
