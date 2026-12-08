import React from "react";
import Link from "next/link";
import { formatAvailabilityLabel } from "@/data/parts";
import {
  formatMachineConditionLabel,
  type MachineRecord,
} from "@/data/machines";
import { buildMachineWhatsAppUrl } from "@/lib/contact";
import { MediaFrame } from "./MediaFrame";

export function MachineCard({ machine }: { machine: MachineRecord }) {
  const firstImage = machine.images[0];
  const machineUrl = `/machines/${machine.slug}/`;
  const whatsappUrl = buildMachineWhatsAppUrl({
    actionType: "ask",
    machineName: machine.title,
    stockId: machine.stockId,
    pageUrl: machineUrl,
  });

  return (
    <article className="group flex flex-col">
      {machine.isSample && (
        <div className="mb-2 bg-amber-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111418]">
          Development Sample Record — Not Real TSL Stock
        </div>
      )}

      <Link href={machineUrl} className="block">
        <MediaFrame
          src={firstImage?.src}
          alt={firstImage?.alt || machine.title}
          hasRealPhoto={Boolean(firstImage?.src)}
          illustration="machine-inspection"
          badgeText=""
          aspectClassName="aspect-[16/10]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3B75]">
          {formatMachineConditionLabel(machine.condition)} · {machine.tonnageClass} ·{" "}
          {formatAvailabilityLabel(machine.availability)}
        </p>

        <h3 className="mt-1 font-display text-xl font-bold leading-snug text-[#111418]">
          <Link href={machineUrl} className="hover:text-[#0B3B75] hover:underline">
            {machine.title}
          </Link>
        </h3>

        <p className="mt-1 text-sm text-[#374151]">
          ID: <span className="font-mono">{machine.stockId}</span>
          {machine.manufactureYear ? ` · Mfg. ${machine.manufactureYear}` : ""}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[#E2E6EC] pt-3">
            <span className="text-base font-bold text-[#111418] tabular-nums">
              {machine.priceMYR !== null
                ? `MYR ${machine.priceMYR.toLocaleString("en-MY")}`
                : "Request a quotation"}
            </span>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <Link href={machineUrl} className="text-[#525D6B] hover:text-[#111418]">
                Specs
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4 hover:text-[#111418]"
              >
                Ask Miss Tan →
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
