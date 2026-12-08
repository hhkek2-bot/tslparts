import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, MessageSquare } from "lucide-react";
import { partCategories } from "@/data/categories";
import { mediaAssets, yardGallery } from "@/data/media";
import { SITE_URL, siteConfig } from "@/data/site";
import { buildPartsWhatsAppUrl } from "@/lib/contact";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Excavator Spare Part Categories & Equipment Segregation | TSL Malaysia",
  description:
    "Browse excavator spare parts segregated by machine system—hydraulic pumps, final drives, engines, undercarriage tracks, cylinders, buckets, booms and electrical controls—plus mini excavator vs other equipment support.",
  path: "/excavator-parts-categories/",
});

const segregationFaqs = [
  {
    question: "How does TSL segregate excavator spare parts by category?",
    answer:
      "We organise excavator spare parts into eight functional machine systems: Hydraulic Pumps & Control Valves, Final Drives & Travel Motors, Engines & Engine Parts, Undercarriage & Tracks, Cylinders & Seal Kits, Buckets & Pins, Booms/Arms & Structural Parts, and Starters/Alternators & Cab Controls. Matching by system and measurement prevents ordering incompatible parts.",
  },
  {
    question: "Does TSL only handle mini excavators, or also other machinery?",
    answer:
      "Mini excavators are our primary specialty for spare parts, used/reconditioned machine sales, repairs, and rental. We also handle supporting parts and workshop enquiries for other excavators, tracked dumpers, crawler dozers, tractors, and forklifts where confirmed.",
  },
  {
    question: "Can buyers from Sabah, Sarawak, and across Peninsular Malaysia order segregated spare parts?",
    answer:
      "Yes. Parts enquiries welcome from across Malaysia, including Sabah and Sarawak. Send the part category, machine model, and delivery postcode to Ah Ming on WhatsApp for a quotation.",
  },
];

export default function ExcavatorPartsCategoriesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Spare Parts", path: "/spare-parts/" },
    { name: "Excavator Parts Categories", path: "/excavator-parts-categories/" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Excavator Spare Part Categories — TSL Parts & Machinery",
    itemListElement: partCategories.map((cat, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: cat.name,
      url: `${SITE_URL}/spare-parts/${cat.slug}/`,
    })),
  };

  const faqJsonLd = buildFaqJsonLd(segregationFaqs);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: "Spare Parts", href: "/spare-parts/" },
            { label: "Excavator Parts Categories" },
          ]}
        />
        <div className="flex flex-col justify-between gap-4 border-b border-[#D0D7E2] pb-6 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
              Parts &amp; Equipment Segregation · Batu Caves, Selangor
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Excavator Spare Part Categories &amp; Equipment Segregation
            </h1>
            <p className="text-sm leading-relaxed text-[#525D6B] sm:text-base">
              TSL focuses on mini excavator spare parts first, with every component system clearly separated so contractors, workshops, and traders find the exact replacement faster. {siteConfig.coverageStatements.partsEnquiryHeadline}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/find-my-part/"
              className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#111418] hover:bg-[#C89D18]"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>Send Photo to Identify Part</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Section 1: 8 Excavator Spare Part Systems (Visual Grid) */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
              1. Excavator Spare Parts by System (8 Categories)
            </h2>
            <p className="mt-1 text-sm text-[#525D6B]">
              Real photos from our Batu Caves parts shelves and yard—click any system for checklists and WhatsApp quotation.
            </p>
          </div>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {partCategories.map((cat) => {
            const media = mediaAssets[cat.slug];
            return (
              <article key={cat.slug} className="group flex flex-col">
                <Link href={`/spare-parts/${cat.slug}/`} className="relative block aspect-[16/10] overflow-hidden rounded bg-[#F1F4F8]">
                  {media?.src && (
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                </Link>
                <div className="flex flex-1 flex-col pt-3.5">
                  <h3 className="font-display text-xl font-bold uppercase text-[#111418]">
                    <Link href={`/spare-parts/${cat.slug}/`} className="hover:text-[#0B3B75] hover:underline">
                      {cat.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525D6B]">
                    {cat.summary}
                  </p>
                  <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#E2E6EC] mt-4">
                    <Link
                      href={`/spare-parts/${cat.slug}/`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B3B75] hover:underline"
                    >
                      <span>Fitment Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildPartsWhatsAppUrl({
                        itemName: cat.name,
                        pageUrl: `/spare-parts/${cat.slug}/`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#111418] underline decoration-[#E0B422] decoration-2 underline-offset-4 hover:text-[#0B3B75]"
                    >
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                      <span>Ask Ah Ming</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Crawlable System-to-Part Reference Table (SEO / GEO / AEO) */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
          2. Quick Part Identification Matrix
        </h2>
        <div className="overflow-x-auto rounded-lg border border-[#D0D7E2] bg-white">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#0B3B75] text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3">Excavator System</th>
                <th className="px-4 py-3">Common Replacement Parts</th>
                <th className="px-4 py-3">Key Measurement / Detail to Send</th>
                <th className="px-4 py-3">Category Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D0D7E2]">
              {partCategories.map((cat) => (
                <tr key={cat.slug} className="hover:bg-[#F1F4F8]">
                  <td className="px-4 py-3 font-bold text-[#111418]">{cat.name}</td>
                  <td className="px-4 py-3 text-xs text-[#525D6B]">
                    {cat.commonComponents.slice(0, 4).join(", ")}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#111418]">
                    {cat.identificationChecklist[0]}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/spare-parts/${cat.slug}/`}
                      className="text-xs font-bold text-[#0B3B75] hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Equipment Segregation (Mini Excavators vs. Other Machinery) */}
      <section className="space-y-8 border-t border-[#D0D7E2] pt-10">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase text-[#111418]">
            3. Equipment Segregation: Mini Excavators vs. Other Machinery
          </h2>
          <p className="mt-1 text-sm text-[#525D6B]">
            We keep compact mini excavators clearly separated from crawler dozers, tracked dumpers, and agricultural tractors so buyers and search engines never confuse machine classes.
          </p>
        </div>

        {/* Mini Excavators Primary */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-bold uppercase text-[#0B3B75]">
              A. Mini Excavators (Primary Specialty — Parts, Sales, Repairs &amp; Rental)
            </h3>
            <Link
              href="/used-mini-excavators/"
              className="text-xs font-bold uppercase text-[#0B3B75] hover:underline"
            >
              View Mini Excavators Page →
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
                <p className="mt-2.5 font-display text-lg font-bold text-[#111418]">
                  {unit.title}
                </p>
                <p className="mt-0.5 text-xs text-[#525D6B]">{unit.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Other Equipment Segregated */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-bold uppercase text-[#111418]">
            B. Other Supported Equipment (Dozers, Tracked Dumpers, Tractors &amp; Forklifts)
          </h3>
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
                <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#0B3B75]">
                  Non-Excavator Machinery
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-[#111418]">
                  {item.equipmentType}
                </p>
                <p className="mt-0.5 text-xs text-[#525D6B]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-[#0B3B75]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            Parts &amp; Equipment Segregation FAQs
          </h2>
        </div>
        <FaqAccordion items={segregationFaqs} />
      </section>
    </div>
  );
}
