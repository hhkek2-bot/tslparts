import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import {
  formatAvailabilityLabel,
  formatConditionLabel,
  formatProvenanceLabel,
  getPartBySlug,
  getPublicParts,
} from "@/data/parts";
import { SITE_URL, siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { PartEnquiryBox } from "@/components/PartEnquiryBox";

export function generateStaticParams() {
  return getPublicParts().map((part) => ({
    "item-slug": part.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "item-slug": string }>;
}): Promise<Metadata> {
  const { "item-slug": slug } = await params;
  const part = getPartBySlug(slug);
  if (!part) {
    return buildPageMetadata({
      title: "Part Not Found",
      description: "Part record not found.",
      path: `/parts/${slug}/`,
      noIndex: true,
    });
  }

  const rawDesc = `${part.name} (${part.stockId}) from TSL Batu Caves, Selangor. Used & replacement mini excavator parts—WhatsApp Ah Ming (+60 16-337 1616) across Malaysia.`;
  const shortDesc = `${part.name} in Batu Caves, Selangor. WhatsApp Ah Ming (+60 16-337 1616) for stock & delivery.`;
  const metaDesc =
    rawDesc.length <= 158
      ? rawDesc
      : shortDesc.length <= 158
        ? shortDesc
        : `${part.name} — WhatsApp Ah Ming (+60 16-337 1616).`.slice(0, 158);
  return buildPageMetadata({
    title: `${part.name}${part.partNumber ? ` (${part.partNumber})` : ""}`,
    description: metaDesc,
    path: `/parts/${part.slug}/`,
    noIndex: part.isSample,
    imagePath: part.images[0]?.src,
  });
}

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ "item-slug": string }>;
}) {
  const { "item-slug": slug } = await params;
  const part = getPartBySlug(slug);
  if (!part) notFound();

  const category = getCategoryBySlug(part.categorySlug);
  const firstImage = part.images[0];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Spare Parts", path: "/spare-parts/" },
    ...(category
      ? [{ name: category.name, path: `/spare-parts/${category.slug}/` }]
      : []),
    { name: part.name, path: `/parts/${part.slug}/` },
  ]);

  const productJsonLd = !part.isSample
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: part.name,
        sku: part.stockId,
        mpn: part.partNumber || undefined,
        image: part.images.map((img) => `${SITE_URL}${img.src}`),
        brand: part.brand ? { "@type": "Brand", name: part.brand } : undefined,
        description: part.identificationDetails,
        url: `${SITE_URL}/parts/${part.slug}/`,
        ...(part.priceMYR !== null
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "MYR",
                price: part.priceMYR,
                itemCondition:
                  part.condition === "new"
                    ? "https://schema.org/NewCondition"
                    : part.condition === "reconditioned"
                    ? "https://schema.org/RefurbishedCondition"
                    : "https://schema.org/UsedCondition",
                availability:
                  part.availability === "available"
                    ? "https://schema.org/InStock"
                    : part.availability === "sold"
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

      {part.isSample && (
        <div className="mb-6 flex items-center gap-3 rounded-md border border-amber-400 bg-amber-100 p-4 text-sm font-semibold text-[#111418]">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
          <span>
            Development Sample Record Only — excluded from production sitemaps and structured data. Not live TSL inventory.
          </span>
        </div>
      )}

      <Breadcrumbs
        items={[
          { label: "Spare Parts", href: "/spare-parts/" },
          ...(category
            ? [{ label: category.shortName, href: `/spare-parts/${category.slug}/` }]
            : []),
          { label: part.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Photos & Technical Details */}
        <div className="space-y-6 lg:col-span-7">
          <MediaFrame
            src={firstImage?.src}
            alt={firstImage?.alt || part.name}
            hasRealPhoto={Boolean(firstImage?.src)}
            illustration={category?.illustration || "hydraulic-pumps"}
            aspectClassName="aspect-[16/11]"
            priority
          />

          {part.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {part.images.slice(1).map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-square overflow-hidden rounded border border-[#DEDCD5] bg-white"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Technical Specification Table */}
          <div className="rounded-md border border-[#DEDCD5] bg-white p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              Part Identification &amp; Specifications
            </h2>
            <dl className="mt-4 divide-y divide-[#DEDCD5] text-sm">
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Stock / Ref ID</dt>
                <dd className="col-span-2 font-mono font-semibold text-[#111418]">
                  {part.stockId}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Part Number</dt>
                <dd className="col-span-2 font-semibold text-[#111418]">
                  {part.partNumber || "Confirm on physical plate / quotation"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Brand / Make</dt>
                <dd className="col-span-2 text-[#111418]">
                  {part.brand || "Unverified — confirm on inspection"}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Condition</dt>
                <dd className="col-span-2 font-semibold text-[#111418]">
                  {formatConditionLabel(part.condition)}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Part Provenance</dt>
                <dd className="col-span-2 text-[#111418]">
                  {formatProvenanceLabel(part.provenance)}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Machine Type</dt>
                <dd className="col-span-2 text-[#111418]">{part.machineType}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Application Notes</dt>
                <dd className="col-span-2 text-[#111418]">
                  {part.compatibleMachines.join(", ")}
                  <p className="mt-1 text-xs text-[#626A70]">
                    {part.compatibilityCheckNote}
                  </p>
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Identification Details</dt>
                <dd className="col-span-2 text-[#111418]">
                  {part.identificationDetails}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Inspection &amp; Defects</dt>
                <dd className="col-span-2 text-[#111418]">
                  {part.inspectionNotes || "No formal bench test note recorded — confirm condition before purchase."}
                  {part.knownDefects && (
                    <p className="mt-1 text-xs font-medium text-amber-800">
                      Noted defect / wear: {part.knownDefects}
                    </p>
                  )}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Warranty &amp; Returns</dt>
                <dd className="col-span-2 text-[#111418]">{part.warrantyNote}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="font-medium text-[#626A70]">Delivery</dt>
                <dd className="col-span-2 text-[#111418]">{part.deliveryNote}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Identity Summary & Enquiry Box */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded bg-[#0B3B75] px-2.5 py-1 text-white">
                {formatConditionLabel(part.condition)}
              </span>
              <span className="rounded border border-[#DEDCD5] bg-[#F7F6F2] px-2.5 py-1 text-[#111418]">
                {formatProvenanceLabel(part.provenance)}
              </span>
              <span className="rounded border border-[#DEDCD5] px-2.5 py-1 text-[#111418]">
                {formatAvailabilityLabel(part.availability)}
              </span>
            </div>

            <div>
              <p className="font-mono text-xs text-[#626A70]">
                Stock ID: {part.stockId}
                {part.partNumber ? ` · Part No: ${part.partNumber}` : ""}
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold uppercase leading-tight text-[#111418]">
                {part.name}
              </h1>
            </div>

            <div className="border-y border-[#DEDCD5] py-3">
              <p className="text-xs font-medium text-[#626A70]">Quotation / Price</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#111418]">
                {part.priceMYR !== null
                  ? `RM ${part.priceMYR.toLocaleString("en-MY")}`
                  : "Request a quotation"}
              </p>
              {part.priceScope && (
                <p className="text-xs text-[#626A70]">{part.priceScope}</p>
              )}
            </div>

            <div className="space-y-2 text-xs text-[#626A70]">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111418]" aria-hidden="true" />
                <span>{siteConfig.coverageStatements.partsEnquiryHeadline}</span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#111418]" aria-hidden="true" />
                <span>
                  Confirm fitment and applicable warranty terms in your quotation before payment.{" "}
                  <Link href="/warranty-returns/" className="font-semibold text-[#111418] underline">
                    Warranty info
                  </Link>
                </span>
              </p>
            </div>
          </div>

          <PartEnquiryBox part={part} />
        </div>
      </div>
    </div>
  );
}
