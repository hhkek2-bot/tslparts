import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, MessageSquare, Phone, Truck } from "lucide-react";
import { getPublicMachines } from "@/data/machines";
import { mediaAssets, yardGallery } from "@/data/media";
import { siteConfig } from "@/data/site";
import { buildMachineWhatsAppUrl } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MachineCard } from "@/components/MachineCard";
import { MediaFrame } from "@/components/MediaFrame";

export const metadata = buildPageMetadata({
  title: "Used & Reconditioned Mini Excavators for Sale | Batu Caves, Malaysia",
  description:
    "Explore used and reconditioned mini excavators for sale from TSL Parts & Machinery in Batu Caves, Selangor. Contact Miss Tan for current units, yard inspection, and delivery quotes.",
  path: "/used-mini-excavators/",
});

export default function UsedMiniExcavatorsPage() {
  const machines = getPublicMachines();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Mini Excavators for Sale", path: "/used-mini-excavators/" },
  ]);

  const askUrl = buildMachineWhatsAppUrl({
    actionType: "ask",
    pageUrl: "/used-mini-excavators/",
  });
  const inspectUrl = buildMachineWhatsAppUrl({
    actionType: "inspect",
    pageUrl: "/used-mini-excavators/",
  });
  const deliveryUrl = buildMachineWhatsAppUrl({
    actionType: "delivery",
    pageUrl: "/used-mini-excavators/",
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Mini Excavators for Sale" }]} />

        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#626A70]">
              Machine Sales · {siteConfig.contacts.machines.contactName} ({siteConfig.contacts.machines.phoneDisplay})
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Used &amp; Reconditioned Mini Excavators
            </h1>
            <p className="text-sm leading-relaxed text-[#626A70] sm:text-base">
              Inspect compact excavators at our Batu Caves, Selangor yard. We list manufacture year, import year, and reconditioning work distinctly, record meter readings honestly, and confirm current availability before you travel.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={askUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Ask Miss Tan About Current Units</span>
              </a>
              <a
                href={inspectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#DEDCD5] bg-[#F7F6F2] px-4 py-3 text-sm font-semibold text-[#111418] hover:border-[#111418]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Arrange Yard Inspection</span>
              </a>
              <a
                href={deliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#DEDCD5] bg-white px-4 py-3 text-sm font-semibold text-[#111418] hover:border-[#111418]"
              >
                <Truck className="h-4 w-4" aria-hidden="true" />
                <span>Request Delivery Quote</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={mediaAssets.machinePlaceholder.src}
              alt={mediaAssets.machinePlaceholder.alt}
              hasRealPhoto={mediaAssets.machinePlaceholder.hasRealPhoto}
              illustration={mediaAssets.machinePlaceholder.illustration}
              badgeText={mediaAssets.machinePlaceholder.caption}
            />
          </div>
        </div>
      </div>

      {/* Live Inventory or Honest Yard Showcase */}
      {machines.length > 0 ? (
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
            Available &amp; Listed Units ({machines.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {machines.map((machine) => (
              <MachineCard key={machine.stockId} machine={machine} />
            ))}
          </div>
        </section>
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
                  Mini Excavators Seen at Our Batu Caves Yard
                </h2>
                <p className="mt-1 text-sm text-[#525D6B]">
                  Yard reference photography—confirm live unit availability, hours, and pricing directly with Miss Tan before visiting.
                </p>
              </div>
              <Link
                href="/excavator-parts-categories/"
                className="text-xs font-bold uppercase text-[#0B3B75] hover:underline"
              >
                See Equipment Segregation →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {yardGallery.miniExcavators.map((unit) => (
                <div key={unit.src}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                    <Image
                      src={unit.src}
                      alt={`${unit.title} — ${unit.note}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#111418]">
                    {unit.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#525D6B]">{unit.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            <div className="rounded-md border border-[#D0D7E2] bg-white p-6">
              <h2 className="font-display text-xl font-bold uppercase text-[#111418]">
                1. Confirm Live Yard Units
              </h2>
              <p className="mt-2 text-sm text-[#525D6B]">
                Yard stock changes regularly as units are inspected, serviced, or sold. Message Miss Tan with your preferred tonnage class (e.g., 1.5–5 tonne) and budget to receive photos and details of current units.
              </p>
            </div>
            <div className="rounded-md border border-[#D0D7E2] bg-white p-6">
              <h2 className="font-display text-xl font-bold uppercase text-[#111418]">
                2. Transparent Condition Notes
              </h2>
              <p className="mt-2 text-sm text-[#525D6B]">
                Used units and reconditioned units are described clearly. Where reconditioning work was done, ask for the specific work carried out rather than assuming full engine or hydraulic rebuilds.
              </p>
            </div>
            <div className="rounded-md border border-[#D0D7E2] bg-white p-6">
              <h2 className="font-display text-xl font-bold uppercase text-[#111418]">
                3. Inspect &amp; Quote Transport
              </h2>
              <p className="mt-2 text-sm text-[#525D6B]">
                Arrange a yard inspection at Batu Caves before committing. Low-loader transport is quoted separately once your unloading site is confirmed.
              </p>
            </div>
          </section>

          {/* Segregated Other Equipment */}
          <section className="space-y-4 border-t border-[#D0D7E2] pt-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              Other Machinery Supported (Segregated From Mini Excavators)
            </h2>
            <p className="text-sm text-[#525D6B]">
              In addition to mini excavators, TSL also handles selected crawler dozers, tracked dumpers, tractors, and forklifts where confirmed.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {yardGallery.otherEquipmentSegregated.map((item) => (
                <div key={item.src}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                    <Image
                      src={item.src}
                      alt={`${item.equipmentType} — ${item.note}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2.5 font-display text-lg font-bold text-[#111418]">
                    {item.equipmentType}
                  </p>
                  <p className="mt-0.5 text-xs text-[#525D6B]">{item.note}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Inspection Checklist */}
      <section className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="space-y-3 md:col-span-8">
            <h2 className="font-display text-2xl font-bold uppercase text-white">
              What to Check During a Batu Caves Yard Inspection
            </h2>
            <ul className="grid gap-2.5 text-sm text-[#E2E8F0] sm:grid-cols-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]" aria-hidden="true" />
                <span>Cold start behaviour, exhaust smoke, and engine serial plate</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]" aria-hidden="true" />
                <span>Track tension, roller wear, and travel motor two-speed tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]" aria-hidden="true" />
                <span>Boom, arm, and bucket pin play plus cylinder rod seal condition</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]" aria-hidden="true" />
                <span>Included buckets, auxiliary piping, and written warranty/transport terms</span>
              </li>
            </ul>
          </div>
          <div className="space-y-3 md:col-span-4">
            <a
              href={siteConfig.contacts.machines.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Miss Tan: {siteConfig.contacts.machines.phoneDisplay}</span>
            </a>
            <Link
              href="/delivery/"
              className="block text-center text-xs font-semibold text-[#DEDCD5] hover:text-white hover:underline"
            >
              Read Machine Transport &amp; Coverage Info →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
