"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  MapPin,
  MessageSquare,
  Phone,
  Search,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { partCategories } from "@/data/categories";
import { homeFaqs } from "@/data/faqs";
import { TechnicalIllustration } from "./TechnicalIllustration";
import { PartsSearchBar } from "./PartsSearchBar";
import { FaqAccordion } from "./FaqAccordion";

type VariantId = "a" | "b" | "c";
type PaletteId = "green-red" | "yellow";

const variantMeta: Record<
  VariantId,
  { name: string; subtitle: string }
> = {
  a: {
    name: "Option A · Daylight Studio",
    subtitle: "Bright white canvas · Open hairline layout · Zero heavy boxes",
  },
  b: {
    name: "Option B · Visual Parts Wall",
    subtitle: "Search-first · Giant image tiles · Minimal text",
  },
  c: {
    name: "Option C · Bold Brand Split",
    subtitle: "Strong brand header · Clean white frame · Picture-led",
  },
};

export function DesignSamplesClient() {
  const [active, setActive] = useState<VariantId>("a");
  const [palette, setPalette] = useState<PaletteId>("green-red");

  const isGR = palette === "green-red";

  // Disciplined 80% White / 15% Deep Industrial Green / 5% Signal Red tokens
  const t = isGR
    ? {
        primaryBg: "bg-[#14532D]", // Deep Industrial Green
        primaryText: "text-white",
        primaryTag: "bg-[#14532D] text-white",
        actionBg: "bg-[#DC2626] hover:bg-[#B91C1C] text-white", // Crisp Signal Red CTA
        actionCircle: "bg-[#DC2626] text-white",
        accentText: "text-[#14532D]",
        accentRedText: "text-[#DC2626]",
        underlineAccent: "decoration-[#DC2626]",
        hoverBorderAccent: "hover:border-[#14532D]",
        softTintBg: "bg-[#F4F6F4]",
        pillBg: "bg-[#E8F0EB] text-[#14532D]",
        heroBannerBg: "bg-[#14532D] text-white",
        heroBannerPill: "bg-[#DC2626] text-white",
        heroBannerSub: "text-[#E6ECE7]",
        heroBannerPrimaryBtn: "bg-[#DC2626] hover:bg-[#B91C1C] text-white",
        heroBannerSecondaryBtn: "bg-white hover:bg-[#F4F6F4] text-[#14532D]",
      }
    : {
        primaryBg: "bg-[#171B1E]",
        primaryText: "text-[#F4C430]",
        primaryTag: "bg-[#171B1E] text-[#F4C430]",
        actionBg: "bg-[#F4C430] hover:bg-[#E5B522] text-[#171B1E]",
        actionCircle: "bg-[#F4C430] text-[#171B1E]",
        accentText: "text-[#171B1E]",
        accentRedText: "text-[#F4C430]",
        underlineAccent: "decoration-[#F4C430]",
        hoverBorderAccent: "hover:border-[#F4C430]",
        softTintBg: "bg-[#F7F6F2]",
        pillBg: "bg-[#F4C430] text-[#171B1E]",
        heroBannerBg: "bg-[#F4C430] text-[#171B1E]",
        heroBannerPill: "bg-[#171B1E] text-[#F4C430]",
        heroBannerSub: "text-[#171B1E]/85",
        heroBannerPrimaryBtn: "bg-[#171B1E] text-[#F4C430]",
        heroBannerSecondaryBtn: "bg-white text-[#171B1E]",
      };

  return (
    <div className="bg-white">
      {/* Sticky Comparison Bar */}
      <div className="sticky top-[102px] z-30 border-b border-[#DEDCD5] bg-[#F7F6F2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#626A70]">
              Palette:
            </span>
            <button
              type="button"
              onClick={() => setPalette("green-red")}
              className={`inline-flex items-center gap-2 rounded px-3 py-1.5 text-xs font-bold transition-colors ${
                isGR
                  ? "bg-[#14532D] text-white"
                  : "border border-[#DEDCD5] bg-white text-[#171B1E]"
              }`}
            >
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D] ring-1 ring-white/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626] ring-1 ring-white/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-[#DEDCD5]" />
              </span>
              <span>Green · Red · White</span>
            </button>
            <button
              type="button"
              onClick={() => setPalette("yellow")}
              className={`inline-flex items-center gap-2 rounded px-3 py-1.5 text-xs font-bold transition-colors ${
                !isGR
                  ? "bg-[#171B1E] text-[#F4C430]"
                  : "border border-[#DEDCD5] bg-white text-[#171B1E]"
              }`}
            >
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F4C430]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#171B1E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-[#DEDCD5]" />
              </span>
              <span>Yellow · Charcoal · White</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["a", "b", "c"] as VariantId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`rounded px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active === id
                    ? `${t.primaryBg} ${t.primaryText}`
                    : "border border-[#DEDCD5] bg-white text-[#171B1E] hover:border-[#171B1E]"
                }`}
              >
                {variantMeta[id].name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          OPTION A: DAYLIGHT STUDIO
          ========================================================= */}
      {active === "a" && (
        <div className="bg-white text-[#171B1E]">
          {/* Clean Brand Accent Bar */}
          <div className={`h-1 w-full ${isGR ? "bg-gradient-to-r from-[#14532D] via-[#14532D] to-[#DC2626]" : "bg-[#F4C430]"}`} />

          <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <p className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${t.pillBg}`}>
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Batu Caves, Selangor · Malaysia</span>
                </p>
                <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#171B1E] sm:text-5xl lg:text-6xl">
                  Mini Excavator Specialists in Malaysia
                </h1>
                <p className="max-w-lg text-base text-[#626A70]">
                  Used spare parts, used and reconditioned mini excavators, servicing, repairs and rental.
                </p>

                <div className="pt-1">
                  <PartsSearchBar placeholder="Search part name, part no. or machine model..." />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                  <Link
                    href="/find-my-part/"
                    className={`inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-bold uppercase tracking-wide ${t.actionBg}`}
                  >
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>Find My Part (Photo ID)</span>
                  </Link>
                  <Link
                    href="/used-mini-excavators/"
                    className={`font-bold ${t.accentText} hover:underline`}
                  >
                    View Mini Excavators →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className={`overflow-hidden rounded-xl ${t.softTintBg}`}>
                  <TechnicalIllustration
                    kind="mini-excavator-hero"
                    theme="light"
                    palette={palette}
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <p className="mt-2 text-right text-[11px] text-[#626A70]">
                  Your real mini excavator yard photo replaces this frame
                </p>
              </div>
            </div>

            {/* Borderless 4-column service strip */}
            <div className="mt-12 grid gap-6 border-t border-[#DEDCD5] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Spare Parts", sub: "Used & replacement parts", href: "/spare-parts/" },
                { title: "Mini Excavators", sub: "Used & recon units for sale", href: "/used-mini-excavators/" },
                { title: "Servicing & Repairs", sub: "Workshop & fault checks", href: "/mini-excavator-repair/" },
                { title: "Rental", sub: "Confirm dates & site location", href: "/mini-excavator-rental/" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center justify-between border-b-2 border-transparent pb-2 transition-colors ${t.hoverBorderAccent}`}
                >
                  <div>
                    <p className={`font-display text-xl font-bold uppercase ${t.accentText}`}>
                      {item.title}
                    </p>
                    <p className="text-xs text-[#626A70]">{item.sub}</p>
                  </div>
                  <ArrowRight className={`h-4 w-4 text-[#626A70] transition-transform group-hover:translate-x-1 ${isGR ? "group-hover:text-[#DC2626]" : "group-hover:text-[#171B1E]"}`} />
                </Link>
              ))}
            </div>
          </section>

          {/* Picture-Led Categories */}
          <section className={`${t.softTintBg} py-14`}>
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="font-display text-3xl font-bold uppercase text-[#171B1E]">
                    What Part Are You Looking For?
                  </h2>
                  <p className="mt-1 text-sm text-[#626A70]">
                    {siteConfig.coverageStatements.partsEnquiryHeadline}
                  </p>
                </div>
                <Link href="/spare-parts/" className={`text-sm font-bold ${t.accentText} hover:underline`}>
                  All Parts →
                </Link>
              </div>

              <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {partCategories.map((cat) => (
                  <Link key={cat.slug} href={`/spare-parts/${cat.slug}/`} className="group block">
                    <div className="overflow-hidden rounded-lg bg-white shadow-xs">
                      <TechnicalIllustration
                        kind={cat.illustration}
                        theme="light"
                        palette={palette}
                        className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                      <h3 className="font-display text-xl font-bold text-[#171B1E] group-hover:underline">
                        {cat.name}
                      </h3>
                      <ArrowRight className={`h-4 w-4 shrink-0 ${t.accentRedText}`} />
                    </div>
                    <p className="mt-0.5 text-xs text-[#626A70]">
                      {cat.commonComponents.slice(0, 3).join(" · ")}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Visual Machine Split */}
          <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 space-y-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className={`overflow-hidden rounded-xl ${t.softTintBg}`}>
                  <TechnicalIllustration
                    kind="machine-inspection"
                    theme="light"
                    palette={palette}
                    className="aspect-[16/9] w-full"
                  />
                </div>
              </div>
              <div className="space-y-4 lg:col-span-5">
                <p className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}>
                  Used &amp; Recon Machine Sales
                </p>
                <h2 className="font-display text-3xl font-bold uppercase text-[#171B1E]">
                  Inspect Units in Batu Caves Before Buying
                </h2>
                <p className="text-sm leading-relaxed text-[#626A70]">
                  Talk directly with Miss Tan for current available mini excavators, clear manufacture and import year details, and yard inspection timing.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={siteConfig.contacts.machines.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded px-5 py-3 text-sm font-bold ${t.actionBg}`}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>WhatsApp Miss Tan ({siteConfig.contacts.machines.phoneDisplay})</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-8 border-t border-[#DEDCD5] pt-10 md:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                  Buying Parts for Your Workshop or Customers?
                </h3>
                <p className="mt-1.5 text-sm text-[#626A70]">
                  Send us your parts list, machine models and delivery location.
                </p>
                <Link
                  href="/find-my-part/?type=trade"
                  className={`mt-4 inline-flex items-center gap-2 rounded px-5 py-2.5 text-xs font-bold uppercase ${t.primaryTag}`}
                >
                  Request a Trade Quotation →
                </Link>
              </div>
              <div className="space-y-2 text-sm text-[#626A70]">
                <p className={`font-bold ${t.accentText}`}>
                  Parts Enquiries · Peninsular Malaysia, Sabah &amp; Sarawak
                </p>
                <p>
                  Parts delivery enquiries, machine transport, workshop/on-site repairs, and rental mobilisation are quoted separately based on item and site location.
                </p>
                <Link href="/delivery/" className="inline-block text-xs font-bold text-[#171B1E] underline">
                  See Delivery &amp; Coverage →
                </Link>
              </div>
            </div>
          </section>

          <section className={`border-t border-[#DEDCD5] ${t.softTintBg} py-12`}>
            <div className="mx-auto grid max-w-[1280px] gap-8 px-4 sm:px-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                  Common Questions
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={homeFaqs} />
                </div>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <h2 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                  Direct Contacts
                </h2>
                <div className="space-y-2 border-t border-[#DEDCD5] pt-3 text-sm">
                  <p>
                    <strong>Parts (Ah Ming):</strong>{" "}
                    <a href={siteConfig.contacts.parts.whatsappBaseUrl} className="underline">
                      {siteConfig.contacts.parts.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <strong>Machine Sales (Miss Tan):</strong>{" "}
                    <a href={siteConfig.contacts.machines.whatsappBaseUrl} className="underline">
                      {siteConfig.contacts.machines.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <strong>Repairs &amp; Rental (Office):</strong>{" "}
                    <a href={siteConfig.contacts.office.phoneHref} className="underline">
                      {siteConfig.contacts.office.phoneDisplay}
                    </a>{" "}
                    · {siteConfig.contacts.office.email}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =========================================================
          OPTION B: VISUAL PARTS WALL
          ========================================================= */}
      {active === "b" && (
        <div className={`${t.softTintBg} text-[#171B1E]`}>
          <section className="border-b border-[#DEDCD5] bg-white py-8 sm:py-10">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-2">
                  <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.pillBg}`}>
                    Batu Caves · Mini Excavator Parts &amp; Machinery
                  </span>
                  <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#171B1E] sm:text-5xl">
                    Find the Right Part Fast
                  </h1>
                  <p className="text-sm text-[#626A70]">
                    Used &amp; replacement spare parts · Used &amp; recon mini excavators · Repairs &amp; rental. {siteConfig.coverageStatements.partsEnquiryHeadline}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/find-my-part/"
                    className={`inline-flex items-center gap-2 rounded px-5 py-3 text-sm font-bold ${t.actionBg}`}
                  >
                    <Camera className="h-4 w-4" />
                    <span>Send Part Photo</span>
                  </Link>
                  <a
                    href={siteConfig.contacts.parts.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded border-2 ${isGR ? "border-[#14532D] text-[#14532D]" : "border-[#171B1E] text-[#171B1E]"} bg-white px-5 py-3 text-sm font-bold`}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>WhatsApp Ah Ming</span>
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <PartsSearchBar />
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {partCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/spare-parts/${cat.slug}/`}
                  className="group relative overflow-hidden rounded-xl bg-white shadow-xs transition-shadow hover:shadow-md"
                >
                  <TechnicalIllustration
                    kind={cat.illustration}
                    theme="light"
                    palette={palette}
                    className="aspect-[16/11] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="flex items-center justify-between bg-white px-5 py-4">
                    <div>
                      <h2 className="font-display text-xl font-bold uppercase text-[#171B1E]">
                        {cat.shortName}
                      </h2>
                      <p className="text-xs text-[#626A70]">
                        {cat.commonComponents[0]}
                      </p>
                    </div>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full ${t.actionCircle}`}>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="bg-white py-12">
            <div className="mx-auto grid max-w-[1280px] gap-6 px-4 sm:px-6 md:grid-cols-2">
              <Link
                href="/used-mini-excavators/"
                className={`group relative overflow-hidden rounded-xl ${t.softTintBg}`}
              >
                <TechnicalIllustration
                  kind="mini-excavator-hero"
                  theme="light"
                  palette={palette}
                  className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between border-t border-[#DEDCD5] bg-white p-5">
                  <div>
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${t.accentText}`}>
                      Sales · Miss Tan ({siteConfig.contacts.machines.phoneDisplay})
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                      Used &amp; Recon Mini Excavators
                    </h3>
                  </div>
                  <ArrowRight className={`h-5 w-5 ${t.accentRedText}`} />
                </div>
              </Link>

              <Link
                href="/mini-excavator-repair/"
                className={`group relative overflow-hidden rounded-xl ${t.softTintBg}`}
              >
                <TechnicalIllustration
                  kind="workshop-bay"
                  theme="light"
                  palette={palette}
                  className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between border-t border-[#DEDCD5] bg-white p-5">
                  <div>
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${t.accentText}`}>
                      Batu Caves Yard · Servicing &amp; Rental
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                      Repairs, Servicing &amp; Rental
                    </h3>
                  </div>
                  <ArrowRight className={`h-5 w-5 ${t.accentRedText}`} />
                </div>
              </Link>
            </div>
          </section>

          <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
            <h2 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
              Questions &amp; Answers
            </h2>
            <div className="mt-4">
              <FaqAccordion items={homeFaqs} />
            </div>
          </section>
        </div>
      )}

      {/* =========================================================
          OPTION C: BOLD BRAND SPLIT
          ========================================================= */}
      {active === "c" && (
        <div className="bg-white text-[#171B1E]">
          <section className={t.heroBannerBg}>
            <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
              <div className="space-y-5 lg:col-span-6">
                <span className={`inline-block rounded px-3 py-1 text-xs font-bold uppercase tracking-wider ${t.heroBannerPill}`}>
                  TSL Parts &amp; Machinery · Batu Caves
                </span>
                <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                  Mini Excavator Specialists in Malaysia
                </h1>
                <p className={`max-w-lg text-base font-medium ${t.heroBannerSub}`}>
                  Used spare parts, used &amp; recon mini excavators, repairs and rental. {siteConfig.coverageStatements.partsEnquiryHeadline}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/find-my-part/"
                    className={`inline-flex items-center gap-2 rounded px-6 py-3.5 text-sm font-bold ${t.heroBannerPrimaryBtn}`}
                  >
                    <Search className="h-4 w-4" />
                    <span>Find My Part</span>
                  </Link>
                  <Link
                    href="/used-mini-excavators/"
                    className={`inline-flex items-center gap-2 rounded px-6 py-3.5 text-sm font-bold ${t.heroBannerSecondaryBtn}`}
                  >
                    <span>View Mini Excavators</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl bg-white p-2 shadow-lg">
                  <TechnicalIllustration
                    kind="mini-excavator-hero"
                    theme="light"
                    palette={palette}
                    className="aspect-[16/10] w-full rounded-lg"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 space-y-12">
            <div className="mx-auto max-w-3xl">
              <PartsSearchBar />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partCategories.map((cat) => (
                <Link key={cat.slug} href={`/spare-parts/${cat.slug}/`} className="group block">
                  <div className={`overflow-hidden rounded-xl ${t.softTintBg}`}>
                    <TechnicalIllustration
                      kind={cat.illustration}
                      theme="light"
                      palette={palette}
                      className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold uppercase text-[#171B1E] group-hover:underline">
                    {cat.name}
                  </h2>
                </Link>
              ))}
            </div>

            <div className={`flex flex-col justify-between gap-6 rounded-xl ${t.softTintBg} p-8 lg:flex-row lg:items-center`}>
              <div className="space-y-1.5">
                <h2 className="font-display text-3xl font-bold uppercase text-[#171B1E]">
                  Not Sure What Part It Is? Send a Photo
                </h2>
                <p className="text-sm text-[#626A70]">
                  WhatsApp Ah Ming ({siteConfig.contacts.parts.phoneDisplay}) for parts, or Miss Tan ({siteConfig.contacts.machines.phoneDisplay}) for mini excavators.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.contacts.parts.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded px-5 py-3 text-sm font-bold ${t.actionBg}`}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Parts</span>
                </a>
                <a
                  href={siteConfig.contacts.office.phoneHref}
                  className="inline-flex items-center gap-2 rounded bg-white px-5 py-3 text-sm font-bold text-[#171B1E] border border-[#DEDCD5]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Office: {siteConfig.contacts.office.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-[#171B1E]">
                Quick Answers (Parts, Machines, Delivery &amp; Warranty)
              </h2>
              <div className="mt-4">
                <FaqAccordion items={homeFaqs} />
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
