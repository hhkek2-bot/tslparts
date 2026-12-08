"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E6EC] bg-white/95 px-3 py-2 backdrop-blur sm:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <Link
          href="/find-my-part/"
          className="flex items-center justify-center rounded bg-[#111418] px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Find My Part
        </Link>
        <a
          href={siteConfig.contacts.parts.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded bg-[#E0B422] px-3 py-2.5 text-xs font-bold text-[#111418]"
        >
          WhatsApp Parts
        </a>
      </div>
    </div>
  );
}
