import React from "react";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { localizedContent, type SupportedLocale } from "@/data/translations";
import { getPublicMachines } from "@/data/machines";
import { mediaAssets } from "@/data/media";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFrame } from "@/components/MediaFrame";
import { MachineCard } from "@/components/MachineCard";

export function LocalizedMachinesPage({ locale }: { locale: SupportedLocale }) {
  const t = localizedContent[locale];
  const machines = getPublicMachines();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.label, path: t.homePath },
    { name: t.nav[1].label, path: t.machinesPath },
  ]);

  return (
    <div lang={t.htmlLang} className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs
          items={[
            { label: t.label, href: t.homePath },
            { label: t.nav[1].label },
          ]}
        />

        <div className="grid items-center gap-8 rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
              {t.machinesPage.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
              {t.machinesPage.h1}
            </h1>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              {t.machinesPage.intro}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={t.whatsappMachinesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>{t.machinesPage.primaryCta}</span>
              </a>
              <a
                href={siteConfig.contacts.machines.phoneHref}
                className="inline-flex items-center gap-2 rounded border border-[#DEDCD5] bg-[#F7F6F2] px-4 py-3 text-sm font-semibold text-[#111418] hover:border-[#111418] tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.machinesPage.inspectCta}</span>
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

      {machines.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-bold text-[#111418]">
            {t.machinesPage.availableHeading} ({machines.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {machines.map((machine) => (
              <MachineCard key={machine.stockId} machine={machine} />
            ))}
          </div>
        </section>
      )}

      <section className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          {t.machinesPage.checklistHeading}
        </h2>
        <ul className="grid gap-2.5 text-sm text-[#E2E8F0] sm:grid-cols-2">
          {t.machinesPage.checklistItems.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B422]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
