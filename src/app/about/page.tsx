import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mediaAssets, yardGallery } from "@/data/media";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";

export const metadata = buildPageMetadata({
  title: "About TSL Parts & Machinery | Batu Caves, Selangor",
  description:
    "About TSL Parts & Machinery (M) Sdn Bhd in Batu Caves, Selangor: mini excavator spare parts, used and reconditioned mini excavators, servicing, repairs and rental.",
  path: "/about/",
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About TSL", path: "/about/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "About TSL" }]} />
        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
              {siteConfig.legalName}
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Mini Excavator Parts &amp; Machinery Specialists in Batu Caves
            </h1>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              {siteConfig.aboutSummary} Operating from {siteConfig.address.full}, we focus on practical, affordable replacement options for mini excavators and related earthmoving equipment.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#111418]">
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </span>
              <span className="text-xs font-semibold text-[#525D6B]">
                Facebook: {siteConfig.social.facebookLabel}
              </span>
            </div>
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

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            Core Business Focus
          </h2>
          <ul className="space-y-2.5 text-sm text-[#525D6B]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Spare parts for earthmoving machinery with strong emphasis on mini excavators and used parts</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Used and reconditioned mini excavator sales with yard inspection access</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Mini excavator servicing, troubleshooting, and repairs</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B75]" aria-hidden="true" />
              <span>Mini excavator rental and supporting capabilities for other excavators, dumpers, tractors, and forklifts</span>
            </li>
          </ul>
        </div>

        <div className="rounded-md border border-[#D0D7E2] bg-white p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            Who We Work With
          </h2>
          <p className="text-sm leading-relaxed text-[#525D6B]">
            We serve equipment owners, earthworks and utility contractors, independent repair workshops, machinery traders, and rental fleet operators. {siteConfig.coverageStatements.partsEnquiryHeadline}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/spare-parts/"
              className="rounded bg-[#E0B422] px-4 py-2.5 text-xs font-bold uppercase text-[#111418] hover:bg-[#C89D18]"
            >
              Browse Spare Parts
            </Link>
            <Link
              href="/contact/"
              className="rounded border border-[#D0D7E2] bg-[#F1F4F8] px-4 py-2.5 text-xs font-bold uppercase text-[#111418] hover:border-[#0B3B75]"
            >
              Contact Directory
            </Link>
          </div>
        </div>
      </div>

      {/* Real Yard & Parts Shelf Proof */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
          At Our Batu Caves Yard &amp; Parts Shelves
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {yardGallery.partsShelves.map((item) => (
            <div
              key={item.src}
              className="overflow-hidden rounded-lg border border-[#D0D7E2] bg-white"
            >
              <div className="relative aspect-[16/10] bg-[#F1F4F8]">
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.note}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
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
    </div>
  );
}
