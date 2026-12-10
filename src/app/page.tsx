import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { partCategories } from "@/data/categories";
import { getPublicParts } from "@/data/parts";
import { getPublicMachines } from "@/data/machines";
import { blogArticles } from "@/data/blogs";
import { homeFaqs } from "@/data/faqs";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { PartCard } from "@/components/PartCard";
import { MachineCard } from "@/components/MachineCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "TSL Parts & Machinery | Used Mini Excavator Parts & Machinery in Malaysia",
  description:
    "Used and affordable mini excavator spare parts, used and reconditioned mini excavators, workshop repairs and rental from our Batu Caves yard. Walk in or WhatsApp Ah Ming across Malaysia including Sabah and Sarawak.",
  path: "/",
});

export default function HomePage() {
  const publicParts = getPublicParts();
  const publicMachines = getPublicMachines();
  const featuredGuides = blogArticles.slice(0, 3);
  const faqJsonLd = buildFaqJsonLd(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative min-h-[500px] overflow-hidden bg-[#111418] text-white lg:min-h-[560px]">
        {mediaAssets.heroExcavator.src && (
          <Image
            src={mediaAssets.heroExcavator.src}
            alt={mediaAssets.heroExcavator.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right md:object-center"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111418]/90 via-[#111418]/55 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[500px] max-w-[1280px] items-center px-4 py-16 sm:px-6 lg:min-h-[560px]">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E0B422] sm:text-sm">
              Batu Caves, Selangor · {siteConfig.shortName}
            </p>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Mini Excavator Specialists in Malaysia
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#F1F5F9] sm:text-lg">
              Used and affordable mini excavator spare parts, used &amp; reconditioned mini excavators, workshop repairs, and rental.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={siteConfig.contacts.parts.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded bg-[#E0B422] px-7 py-3.5 text-base font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
              >
                WhatsApp Ah Ming
              </a>
              <Link
                href="/used-mini-excavators/"
                className="inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/50 underline-offset-8 transition-colors hover:decoration-[#E0B422]"
              >
                <span>Browse Mini Excavators</span>
                <ArrowRight className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
              </Link>
            </div>

            <p className="pt-1 text-sm text-[#E2E8F0]">
              Walk in to match parts at our Batu Caves yard or WhatsApp us—enquiries welcome across Malaysia, including Sabah and Sarawak.
            </p>
          </div>
        </div>
      </section>

      {/* Spare Parts by Category */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#0B3B75] tabular-nums">
                Used &amp; Replacement Parts · Ah Ming ({siteConfig.contacts.parts.phoneDisplay})
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Excavator Spare Parts in Yard Stock
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#374151] sm:text-base">
                Looking for older or more affordable used original parts? Like most traditional yards, not every individual used part is listed online—visit our Batu Caves yard to match your sample in person, or WhatsApp Ah Ming with a photo so we can check our shelves for you.
              </p>
            </div>
            <Link
              href="/spare-parts/"
              className="shrink-0 text-sm font-semibold text-[#0B3B75] hover:underline"
            >
              All Spare Parts →
            </Link>
          </div>

          <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {partCategories.map((cat) => {
              const media = mediaAssets[cat.slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/spare-parts/${cat.slug}/`}
                  className="group block min-w-0"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                    {media?.src && (
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <h3 className="mt-3.5 font-display text-xl font-bold uppercase text-[#111418] group-hover:text-[#0B3B75]">
                    {cat.shortName}
                  </h3>
                  <p className="mt-1 truncate text-sm text-[#374151]">
                    {cat.commonComponents[0]}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Stock & Workshop */}
      <section className="bg-[#F6F7F9] py-16">
        <div className="mx-auto max-w-[1280px] space-y-20 px-4 sm:px-6">
          {publicParts.length > 0 && (
            <div>
              <div className="flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
                  Featured Spare Parts
                </h2>
                <Link href="/spare-parts/" className="text-sm font-semibold text-[#0B3B75] hover:underline">
                  View All →
                </Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {publicParts.slice(0, 6).map((part) => (
                  <PartCard key={part.stockId} part={part} />
                ))}
              </div>
            </div>
          )}

          {publicMachines.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#0B3B75] tabular-nums">
                    Machine Sales · Miss Tan ({siteConfig.contacts.machines.phoneDisplay})
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold uppercase text-[#111418]">
                    Used &amp; Reconditioned Mini Excavators
                  </h2>
                </div>
                <Link href="/used-mini-excavators/" className="text-sm font-semibold text-[#0B3B75] hover:underline">
                  View All →
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {publicMachines.slice(0, 3).map((machine) => (
                  <MachineCard key={machine.stockId} machine={machine} />
                ))}
              </div>
            </div>
          )}

          {/* Batu Caves Workshop */}
          <div className="grid items-center gap-10 border-t border-[#E2E6EC] pt-16 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#0B3B75]">
                Batu Caves Workshop · Repairs &amp; Rental
              </p>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Servicing, Repairs &amp; Rental
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Hydraulic repairs, final drive and track work, cylinder resealing, and mini excavator rental from our Batu Caves workshop. We also support other excavators, dumpers, tractors, and forklifts.
              </p>
              <div className="flex flex-wrap gap-6 pt-2 text-base font-semibold">
                <Link
                  href="/mini-excavator-repair/"
                  className="text-[#0B3B75] hover:underline"
                >
                  Servicing &amp; Repairs →
                </Link>
                <Link
                  href="/mini-excavator-rental/"
                  className="text-[#111418] hover:text-[#0B3B75] hover:underline"
                >
                  Mini Excavator Rental →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded bg-white">
                {mediaAssets.workshopBay.src && (
                  <Image
                    src={mediaAssets.workshopBay.src}
                    alt={mediaAssets.workshopBay.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides & Blog */}
      <section className="border-t border-[#E2E6EC] bg-white py-16">
        <div className="mx-auto max-w-[1280px] space-y-10 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#0B3B75]">
                Practical Guides &amp; Blog
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
                Helpful Tips for Machine Owners &amp; Workshops
              </h2>
            </div>
            <Link href="/blog/" className="text-sm font-semibold text-[#0B3B75] hover:underline">
              View All Guides →
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}/`}
                className="group block space-y-3"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                  <Image
                    src={guide.coverImage}
                    alt={guide.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="font-display text-xl font-bold leading-snug text-[#111418] group-hover:text-[#0B3B75]">
                  {guide.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#374151]">
                  {guide.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Questions & Direct Contacts */}
      <section className="border-t border-[#E2E6EC] bg-[#F6F7F9] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Common Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Contact TSL
            </h2>

            <div className="divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
              <div className="py-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
                  Spare Parts · {siteConfig.contacts.parts.contactName}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#111418] tabular-nums">
                  {siteConfig.contacts.parts.phoneDisplay}
                </p>
                <div className="mt-2.5 flex gap-5 text-sm font-semibold">
                  <a
                    href={siteConfig.contacts.parts.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B3B75] hover:underline"
                  >
                    WhatsApp →
                  </a>
                  <a href={siteConfig.contacts.parts.phoneHref} className="text-[#374151] hover:text-[#111418]">
                    Call
                  </a>
                </div>
              </div>

              <div className="py-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
                  Mini Excavator Sales · {siteConfig.contacts.machines.contactName}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#111418] tabular-nums">
                  {siteConfig.contacts.machines.phoneDisplay}
                </p>
                <div className="mt-2.5 flex gap-5 text-sm font-semibold">
                  <a
                    href={siteConfig.contacts.machines.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B3B75] hover:underline"
                  >
                    WhatsApp →
                  </a>
                  <a href={siteConfig.contacts.machines.phoneHref} className="text-[#374151] hover:text-[#111418]">
                    Call
                  </a>
                </div>
              </div>

              <div className="py-5 text-sm text-[#374151]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#111418]">
                  Repairs, Rental &amp; Batu Caves Yard
                </p>
                <p className="mt-1.5">{siteConfig.address.full}</p>
                <p className="mt-2 font-semibold text-[#111418] tabular-nums">
                  <a href={siteConfig.contacts.office.phoneHref} className="hover:underline">
                    {siteConfig.contacts.office.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a href={siteConfig.contacts.office.emailHref} className="hover:underline">
                    {siteConfig.contacts.office.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
