import React from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-20 text-center sm:px-6 space-y-6">
      <p className="text-xs font-bold uppercase tracking-widest text-[#0B3B75]">
        {siteConfig.shortName} · Batu Caves, Selangor
      </p>
      <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mx-auto max-w-lg text-base text-[#374151]">
        Looking for used mini excavator spare parts or machines? Message Ah Ming directly on WhatsApp or return to our spare parts catalogue.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <a
          href={siteConfig.contacts.parts.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Ah Ming ({siteConfig.contacts.parts.phoneDisplay})</span>
        </a>
        <Link
          href="/spare-parts/"
          className="rounded border border-[#D0D7E2] bg-white px-6 py-3 text-sm font-semibold text-[#111418] hover:border-[#0B3B75]"
        >
          Browse Spare Parts
        </Link>
        <Link
          href="/"
          className="text-sm font-semibold text-[#0B3B75] hover:underline"
        >
          Back to Home →
        </Link>
      </div>
    </div>
  );
}
