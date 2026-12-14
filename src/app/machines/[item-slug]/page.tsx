import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import {
  formatMachineConditionLabel,
  getMachineBySlug,
  getPublicMachines,
} from "@/data/machines";
import { formatAvailabilityLabel } from "@/data/parts";
import { SITE_URL, siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { MachineEnquiryBox } from "@/components/MachineEnquiryBox";

export function generateStaticParams() {
  return getPublicMachines().map((m) => ({
    "item-slug": m.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "item-slug": string }>;
}): Promise<Metadata> {
  const { "item-slug": slug } = await params;
  const machine = getMachineBySlug(slug);
  if (!machine) {
    return buildPageMetadata({
      title: "Machine Not Found",
      description: "Machine record not found.",
      path: `/machines/${slug}/`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${machine.title} | For Sale Malaysia`,
    description: `${formatMachineConditionLabel(machine.condition)} ${machine.title} (${machine.stockId}) at TSL Batu Caves, Selangor. WhatsApp Miss Tan (+60 16-216 1988) to inspect.`,
    path: `/machines/${machine.slug}/`,
    noIndex: machine.isSample,
    imagePath: machine.images[0]?.src,
  });
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ "item-slug": string }>;
}) {
  const { "item-slug": slug } = await params;
  const machine = getMachineBySlug(slug);
  if (!machine) notFound();

  const firstImage = machine.images[0];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Mini Excavators for Sale", path: "/used-mini-excavators/" },
    { name: machine.title, path: `/machines/${machine.slug}/` },
  ]);

  const productJsonLd = !machine.isSample
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: machine.title,
        sku: machine.stockId,
        image: machine.images.map((img) => `${SITE_URL}${img.src}`),
        brand: { "@type": "Brand", name: machine.make },
        model: machine.model,
        url: `${SITE_URL}/machines/${machine.slug}/`,
        ...(machine.priceMYR !== null
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "MYR",
                price: machine.priceMYR,
                itemCondition:
                  machine.condition === "reconditioned"
                    ? "https://schema.org/RefurbishedCondition"
                    : "https://schema.org/UsedCondition",
                availability:
                  machine.availability === "available"
                    ? "https://schema.org/InStock"
                    : machine.availability === "sold"
                    ? "https://schema.org/OutOfStock"
                    : "https://schema.org/LimitedAvailability",
                seller: {
                  "@type": "Organization",
                  name: siteConfig.legalName,
                },
              },
            }
          : {}),
      }
    : null;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}

      {machine.isSample && (
        <div className="mb-6 flex items-center gap-3 rounded-md border border-amber-400 bg-amber-100 p-4 text-sm font-semibold text-[#111418]">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
          <span>
            Development Sample Record Only — excluded from production sitemaps and structured data.
          </span>
        </div>
      )}

      <Breadcrumbs
        items={[
          { label: "Mini Excavators for Sale", href: "/used-mini-excavators/" },
          { label: machine.title },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <MediaFrame
            src={firstImage?.src}
            alt={firstImage?.alt || machine.title}
            hasRealPhoto={Boolean(firstImage?.src)}
            illustration="machine-inspection"
            aspectClassName="aspect-[16/10]"
            priority
          />

          <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              Machine Specifications &amp; Condition History
            </h2>
            <dl className="mt-4 divide-y divide-[#DEDCD5] text-sm">
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Stock ID</dt>
                <dd className="col-span-2 font-mono font-semibold text-[#111418]">
                  {machine.stockId}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Make &amp; Model</dt>
                <dd className="col-span-2 font-semibold text-[#111418]">
                  {machine.make} {machine.model}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Manufacture Year</dt>
                <dd className="col-span-2 text-[#111418]">
                  {machine.manufactureYear ?? "Confirm on inspection"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Import Year</dt>
                <dd className="col-span-2 text-[#111418]">
                  {machine.importYear ?? "Not specified / confirm on enquiry"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Reconditioning Year</dt>
                <dd className="col-span-2 text-[#111418]">
                  {machine.reconditionYear ?? "Not applicable / confirm on enquiry"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Recorded Meter Hours</dt>
                <dd className="col-span-2 text-[#111418]">
                  {machine.meterHours !== null
                    ? `${machine.meterHours.toLocaleString("en-MY")} hours (recorded on meter)`
                    : "Confirm on inspection"}
                  <p className="mt-1 text-xs text-[#626A70]">{machine.meterHoursNote}</p>
                </dd>
              </div>
              {machine.specifications.map((spec) => (
                <div key={spec.label} className="grid grid-cols-3 gap-2 py-3">
                  <dt className="font-medium text-[#626A70]">{spec.label}</dt>
                  <dd className="col-span-2 text-[#111418]">{spec.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Attachments</dt>
                <dd className="col-span-2 text-[#111418]">
                  {machine.attachmentsIncluded.join(", ")}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Inspection &amp; Work Done</dt>
                <dd className="col-span-2 text-[#111418]">
                  <p>{machine.inspectionSummary || "Yard inspection welcomed before purchase."}</p>
                  {machine.reconditioningWork && (
                    <p className="mt-1 text-xs text-[#626A70]">
                      Work carried out: {machine.reconditioningWork}
                    </p>
                  )}
                  {machine.knownDefects && (
                    <p className="mt-1 text-xs font-medium text-amber-800">
                      Noted defects: {machine.knownDefects}
                    </p>
                  )}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Warranty &amp; Transport</dt>
                <dd className="col-span-2 space-y-1 text-[#111418]">
                  <p>{machine.warrantyNote}</p>
                  <p className="text-xs text-[#626A70]">{machine.transportNote}</p>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded bg-[#0B3B75] px-2.5 py-1 text-white">
                {formatMachineConditionLabel(machine.condition)}
              </span>
              <span className="rounded border border-[#DEDCD5] bg-[#F7F6F2] px-2.5 py-1 text-[#111418]">
                {machine.tonnageClass}
              </span>
              <span className="rounded border border-[#DEDCD5] px-2.5 py-1 text-[#111418]">
                {formatAvailabilityLabel(machine.availability)}
              </span>
            </div>
            <h1 className="font-display text-3xl font-extrabold uppercase text-[#111418]">
              {machine.title}
            </h1>
            <p className="font-mono text-xs text-[#626A70]">Stock ID: {machine.stockId}</p>
            <div className="border-t border-[#DEDCD5] pt-3">
              <p className="text-xs text-[#626A70]">Price</p>
              <p className="font-display text-2xl font-bold text-[#111418]">
                {machine.priceMYR !== null
                  ? `RM ${machine.priceMYR.toLocaleString("en-MY")}`
                  : "Request a quotation"}
              </p>
            </div>
          </div>

          <MachineEnquiryBox machine={machine} />
        </div>
      </div>
    </div>
  );
}
