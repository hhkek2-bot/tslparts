import React from "react";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Contact & Batu Caves Yard Location",
  description:
    "WhatsApp Ah Ming for spare parts (+60 16-337 1616), Miss Tan for mini excavators (+60 16-216 1988), or email kansai1966@hotmail.com in Batu Caves.",
  path: "/contact/",
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          Contact TSL Parts &amp; Machinery
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#626A70] sm:text-base">
          Reach the right person directly for spare parts, used or reconditioned mini excavators, or servicing and rental enquiries.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Parts */}
        <div className="flex flex-col rounded-md border border-[#D0D7E2] border-t-4 border-t-[#C81E1E] bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
            Spare Parts Enquiries
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
            {siteConfig.contacts.parts.contactName}
          </h2>
          <p className="mt-1 text-lg font-bold text-[#111418]">
            {siteConfig.contacts.parts.phoneDisplay}
          </p>
          <p className="mt-2 text-sm text-[#525D6B]">
            {siteConfig.contacts.parts.notes}
          </p>
          <div className="mt-auto pt-5 flex flex-col gap-2">
            <a
              href={siteConfig.contacts.parts.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-2.5 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Ah Ming</span>
            </a>
            <a
              href={siteConfig.contacts.parts.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-[#DEDCD5] px-4 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {siteConfig.contacts.parts.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Machines */}
        <div className="flex flex-col rounded-md border border-[#D0D7E2] border-t-4 border-t-[#0B3B75] bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
            Mini Excavator Sales
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
            {siteConfig.contacts.machines.contactName}
          </h2>
          <p className="mt-1 text-lg font-bold text-[#111418]">
            {siteConfig.contacts.machines.phoneDisplay}
          </p>
          <p className="mt-2 text-sm text-[#525D6B]">
            {siteConfig.contacts.machines.notes}
          </p>
          <div className="mt-auto pt-5 flex flex-col gap-2">
            <a
              href={siteConfig.contacts.machines.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#0B3B75] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#072852]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Miss Tan</span>
            </a>
            <a
              href={siteConfig.contacts.machines.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-[#DEDCD5] px-4 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {siteConfig.contacts.machines.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Office */}
        <div className="flex flex-col rounded-md border border-[#DEDCD5] border-t-4 border-t-[#111418] bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#626A70]">
            Servicing, Repairs &amp; Rental
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
            {siteConfig.contacts.office.contactName}
          </h2>
          <p className="mt-1 text-base font-bold text-[#111418]">
            {siteConfig.contacts.office.email}
          </p>
          <p className="mt-2 text-sm text-[#626A70]">
            {siteConfig.contacts.office.notes}
          </p>
          <div className="mt-auto pt-5 flex flex-col gap-2">
            <a
              href={siteConfig.contacts.parts.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-2.5 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Ah Ming (Parts &amp; Repairs)</span>
            </a>
            <a
              href={siteConfig.contacts.office.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#F7F6F2] border border-[#DEDCD5] px-4 py-2.5 text-sm font-bold text-[#111418] hover:border-[#111418]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email {siteConfig.contacts.office.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Batu Caves Location */}
      <div className="rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#0B3B75]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
                Workshop &amp; Yard Address
              </h2>
            </div>
            <p className="text-base font-semibold text-[#111418]">
              {siteConfig.legalName}
            </p>
            <p className="text-sm text-[#525D6B]">{siteConfig.address.full}</p>
            <p className="text-xs text-[#525D6B]">
              Please contact Ah Ming, Miss Tan, or the office before visiting to confirm stock readiness or inspection timing.
            </p>
          </div>
          <a
            href={siteConfig.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded bg-[#0B3B75] px-5 py-3 text-sm font-bold text-white hover:bg-[#072852]"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  );
}
