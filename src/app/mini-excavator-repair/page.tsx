import React from "react";
import Image from "next/image";
import { CheckCircle2, Wrench } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mediaAssets, yardGallery } from "@/data/media";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { ServiceEnquiryClient } from "@/components/ServiceEnquiryClient";

export const metadata = buildPageMetadata({
  title: "Mini Excavator Servicing & Repairs | Batu Caves",
  description:
    "Mini excavator hydraulic repairs, undercarriage work and diesel servicing in Batu Caves, Selangor—plus support for dumpers, tractors and forklifts.",
  path: "/mini-excavator-repair/",
});

export default function MiniExcavatorRepairPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Servicing & Repairs", path: "/mini-excavator-repair/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Servicing & Repairs" }]} />
        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
              Workshop &amp; Repairs · {siteConfig.locationShort}
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Mini Excavator Servicing &amp; Repairs
            </h1>
            <p className="text-sm leading-relaxed text-[#626A70] sm:text-base">
              Based at Batu Caves, Selangor, TSL handles servicing, troubleshooting, and repairs for mini excavators—as well as supporting repair enquiries for other excavators, dumpers, tractors, and forklifts.
            </p>
            <p className="text-xs text-[#626A70]">
              {siteConfig.coverageStatements.repairsCoverage.detail}
            </p>
          </div>
          <div className="lg:col-span-5">
            <MediaFrame
              src={mediaAssets.workshopBay.src}
              alt={mediaAssets.workshopBay.alt}
              hasRealPhoto={mediaAssets.workshopBay.hasRealPhoto}
              illustration={mediaAssets.workshopBay.illustration}
              badgeText={mediaAssets.workshopBay.caption}
            />
          </div>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#111418]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              Workshop Capabilities &amp; Supported Equipment
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-[#111418]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Mini excavator hydraulic pump, travel motor, and cylinder servicing</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Undercarriage, track tensioner, roller, and pin/bushing replacement</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Compact diesel engine maintenance and cooling/fuel checks</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Secondary support for other excavators, dumpers, tractors, and forklifts</span>
            </li>
          </ul>
        </div>

        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            Assessment &amp; Quotation Process
          </h2>
          <ol className="space-y-2.5 text-sm text-[#626A70]">
            <li>
              <strong className="text-[#111418]">1. Share model, fault &amp; location:</strong> Tell us what machine you run, the symptom, and where the machine is located.
            </li>
            <li>
              <strong className="text-[#111418]">2. Confirm workshop vs. on-site check:</strong> Our office confirms whether bringing the machine or component to Batu Caves or arranging an on-site check makes sense.
            </li>
            <li>
              <strong className="text-[#111418]">3. Inspection &amp; parts quote:</strong> Repair scope and parts options (used, reconditioned, or replacement) are quoted before work proceeds.
            </li>
          </ol>
          <p className="pt-2 text-xs text-[#626A70]">
            Looking only for used or replacement spare parts?{" "}
            <a
              href={siteConfig.contacts.parts.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B3B75] underline"
            >
              WhatsApp Ah Ming ({siteConfig.contacts.parts.phoneDisplay}) →
            </a>
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          Inside Our Batu Caves Workshop &amp; Yard
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {yardGallery.workshop.map((item) => (
            <div
              key={item.src}
              className="overflow-hidden rounded-lg border border-[#D0D7E2] bg-white"
            >
              <div className="relative aspect-[16/10] bg-[#F1F4F8]">
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.note}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="p-3.5">
                <p className="font-display text-lg font-bold text-[#111418]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#525D6B]">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          Enquire About Servicing or Repairs
        </h2>
        <ServiceEnquiryClient mode="repair" />
      </section>
    </div>
  );
}
