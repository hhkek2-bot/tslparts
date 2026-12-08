"use client";

import React from "react";
import Link from "next/link";
import {
  formatAvailabilityLabel,
  formatConditionLabel,
  formatProvenanceLabel,
  type PartRecord,
} from "@/data/parts";
import { getCategoryBySlug } from "@/data/categories";
import { buildPartsWhatsAppUrl } from "@/lib/contact";
import { MediaFrame } from "./MediaFrame";
import { useQuoteTray } from "./QuoteTrayProvider";

export function PartCard({ part }: { part: PartRecord }) {
  const { addItem } = useQuoteTray();
  const category = getCategoryBySlug(part.categorySlug);
  const firstImage = part.images[0];
  const partUrl = `/parts/${part.slug}/`;
  const whatsappUrl = buildPartsWhatsAppUrl({
    itemName: part.name,
    stockId: part.stockId,
    partNumber: part.partNumber || undefined,
    pageUrl: partUrl,
  });

  return (
    <article className="group flex flex-col">
      {part.isSample && (
        <div className="mb-2 bg-amber-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111418]">
          Development Sample Record — Not Real TSL Stock
        </div>
      )}

      <Link href={partUrl} className="block">
        <MediaFrame
          src={firstImage?.src}
          alt={firstImage?.alt || part.name}
          hasRealPhoto={Boolean(firstImage?.src)}
          illustration={category?.illustration || "hydraulic-pumps"}
          badgeText=""
          aspectClassName="aspect-[16/10]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3B75]">
          {formatConditionLabel(part.condition)} · {formatAvailabilityLabel(part.availability)} ·{" "}
          <span className="font-mono text-[#525D6B]">{part.stockId}</span>
        </p>

        <h3 className="mt-1 font-display text-xl font-bold leading-snug text-[#111418]">
          <Link href={partUrl} className="hover:text-[#0B3B75] hover:underline">
            {part.name}
          </Link>
        </h3>

        <p className="mt-1 text-sm text-[#374151]">
          {part.brand ? `${part.brand} · ` : ""}
          {formatProvenanceLabel(part.provenance)}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[#E2E6EC] pt-3">
            <span className="text-sm font-bold text-[#111418]">
              {part.priceMYR !== null
                ? `RM ${part.priceMYR.toLocaleString("en-MY")}`
                : "Request a quotation"}
            </span>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: part.stockId,
                    name: part.name,
                    stockId: part.stockId,
                    partNumber: part.partNumber,
                    url: partUrl,
                  })
                }
                className="text-[#525D6B] hover:text-[#111418]"
              >
                + Add
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4 hover:text-[#111418]"
              >
                Enquire →
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
