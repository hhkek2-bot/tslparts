import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Warranty & Returns Information",
  description:
    "How warranty and return terms apply to used spare parts, reconditioned items, replacement parts, and mini excavators at TSL Parts & Machinery.",
  path: "/warranty-returns/",
});

export default function WarrantyReturnsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Warranty & Returns", path: "/warranty-returns/" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div>
        <Breadcrumbs items={[{ label: "Warranty & Returns" }]} />
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          Warranty &amp; Returns Information
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#626A70] sm:text-base">
          Because TSL supplies a mix of used, reconditioned, and replacement spare parts as well as used and reconditioned mini excavators, warranty and return terms depend on the specific item or service.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#111418]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
              Confirm Coverage in Your Quotation
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#626A70]">
            Rather than publishing a blanket guarantee that does not reflect the condition of individual used components, we confirm any applicable warranty, testing scope, or return terms directly in your quotation before payment or dispatch.
          </p>
        </div>

        <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            What to Ask Before Confirming Your Order
          </h2>
          <ul className="space-y-2 text-sm text-[#626A70]">
            <li>• Whether the specific part is used, reconditioned, or new</li>
            <li>• What inspection or bench checks have been carried out</li>
            <li>• Any applicable warranty coverage and duration for that item</li>
            <li>• Fitment verification steps and return-freight responsibility if an item is ordered in error</li>
          </ul>
        </div>
      </div>

      <div className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-2xl font-bold uppercase text-white">
            Need Clarification on an Item or Quotation?
          </p>
          <p className="mt-1 text-sm text-[#E2E8F0]">
            Speak directly with Ah Ming (Parts: {siteConfig.contacts.parts.phoneDisplay}), Miss Tan (Machines: {siteConfig.contacts.machines.phoneDisplay}), or our office ({siteConfig.contacts.office.phoneDisplay}).
          </p>
        </div>
        <Link
          href="/contact/"
          className="inline-flex shrink-0 items-center justify-center rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
        >
          Contact TSL
        </Link>
      </div>
    </div>
  );
}
