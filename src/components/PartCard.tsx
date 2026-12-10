import React from "react";
import Link from "next/link";
import {
  formatAvailabilityLabel,
  formatConditionLabel,
  formatProvenanceLabel,
  type PartRecord,
} from "@/data/parts";
import { getCategoryBySlug } from "@/data/categories";
import { MediaFrame } from "./MediaFrame";

export function PartCard({ part }: { part: PartRecord }) {
  const category = getCategoryBySlug(part.categorySlug);
  const firstImage = part.images[0];
  const partUrl = `/parts/${part.slug}/`;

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
            <Link
              href={partUrl}
              className="text-xs font-semibold text-[#0B3B75] hover:underline"
            >
              View Details →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
