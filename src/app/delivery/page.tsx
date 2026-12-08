import React from "react";
import { MapPin, PackageCheck, Truck, Wrench } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceEnquiryClient } from "@/components/ServiceEnquiryClient";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Delivery & Coverage | Parts Enquiries Across Malaysia, Sabah & Sarawak",
  description:
    "How TSL Parts & Machinery handles spare parts delivery enquiries across Peninsular Malaysia, Sabah and Sarawak separately from machine transport, repairs and rental.",
  path: "/delivery/",
});

const deliveryFaqs = [
  {
    question: "Can I enquire about spare parts from Sabah or Sarawak?",
    answer:
      "Yes. Parts enquiries welcome from across Malaysia, including Sabah and Sarawak. Provide the part details and your town or postcode so packing and courier or freight options can be confirmed in your quotation.",
  },
  {
    question: "Does nationwide parts enquiry mean nationwide on-site repair or rental?",
    answer:
      "No. Parts delivery enquiries, machine transport, workshop/on-site repairs, and rental mobilisation are arranged separately. Repairs and rental are based out of Batu Caves, Selangor and subject to confirmation by job location.",
  },
  {
    question: "Can I collect spare parts directly from Batu Caves?",
    answer:
      "Yes. Confirm stock availability and readiness with Ah Ming first before coming to Lot 6015-1488-1C, Batu 7½, Jalan Ipoh, 68100 Batu Caves, Selangor.",
  },
];

export default function DeliveryPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Delivery & Coverage", path: "/delivery/" },
  ]);
  const faqJsonLd = buildFaqJsonLd(deliveryFaqs);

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
        <Breadcrumbs items={[{ label: "Delivery & Coverage" }]} />
        <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
          Base: {siteConfig.address.full}
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          Delivery &amp; Coverage Information
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#626A70] sm:text-base">
          {siteConfig.coverageStatements.partsEnquiryHeadline} To avoid confusion, we keep spare parts delivery enquiries separate from machine transport, servicing/repairs, and rental mobilisation.
        </p>
      </div>

      {/* Four Separated Coverage Statements */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
          <PackageCheck className="h-5 w-5 text-[#111418]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[#111418]">
            {siteConfig.coverageStatements.partsDelivery.title}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#111418]">
            {siteConfig.coverageStatements.partsDelivery.summary}
          </p>
          <p className="mt-1.5 text-sm text-[#626A70]">
            {siteConfig.coverageStatements.partsDelivery.detail}
          </p>
        </div>

        <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
          <Truck className="h-5 w-5 text-[#111418]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[#111418]">
            {siteConfig.coverageStatements.machineTransport.title}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#111418]">
            {siteConfig.coverageStatements.machineTransport.summary}
          </p>
          <p className="mt-1.5 text-sm text-[#626A70]">
            {siteConfig.coverageStatements.machineTransport.detail}
          </p>
        </div>

        <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
          <Wrench className="h-5 w-5 text-[#111418]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[#111418]">
            {siteConfig.coverageStatements.repairsCoverage.title}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#111418]">
            {siteConfig.coverageStatements.repairsCoverage.summary}
          </p>
          <p className="mt-1.5 text-sm text-[#626A70]">
            {siteConfig.coverageStatements.repairsCoverage.detail}
          </p>
        </div>

        <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
          <MapPin className="h-5 w-5 text-[#111418]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[#111418]">
            {siteConfig.coverageStatements.rentalMobilisation.title}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#111418]">
            {siteConfig.coverageStatements.rentalMobilisation.summary}
          </p>
          <p className="mt-1.5 text-sm text-[#626A70]">
            {siteConfig.coverageStatements.rentalMobilisation.detail}
          </p>
        </div>
      </div>

      {/* Parts Delivery Quote Builder */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          Request a Parts Delivery Quotation (Peninsular, Sabah &amp; Sarawak)
        </h2>
        <ServiceEnquiryClient mode="delivery" />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          Delivery &amp; Collection FAQs
        </h2>
        <FaqAccordion items={deliveryFaqs} />
      </section>
    </div>
  );
}
