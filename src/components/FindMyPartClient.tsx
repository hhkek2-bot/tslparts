"use client";

import React, { useMemo, useState } from "react";
import { Camera, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildPartsWhatsAppUrl } from "@/lib/contact";

export function FindMyPartClient() {
  const [machineModel, setMachineModel] = useState("");
  const [partNeeded, setPartNeeded] = useState("");
  const [location, setLocation] = useState("");

  const whatsappUrl = useMemo(
    () =>
      buildPartsWhatsAppUrl({
        itemName: partNeeded.trim() || "Spare Part Enquiry (Sending Photos)",
        machineModel: machineModel.trim() || "Will attach nameplate photo in WhatsApp",
        location: location.trim() || undefined,
        pageUrl: "/find-my-part/",
      }),
    [machineModel, partNeeded, location]
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left: Simple Direct WhatsApp + 3-Photo Checklist */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-md bg-[#0B3B75] p-6 text-white sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-[#E0B422]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              3 Quick Photos to Send on WhatsApp
            </h2>
          </div>

          <ol className="space-y-3 text-sm">
            <li className="rounded bg-white/10 p-4">
              <p className="font-bold text-white">1. Machine or Engine Nameplate</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                Snap the metal serial plate on the machine frame, pump housing, or engine block.
              </p>
            </li>
            <li className="rounded bg-white/10 p-4">
              <p className="font-bold text-white">2. Old Part Next to a Tape Measure</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                Show bolt holes, shaft teeth, hose ports, or pin size clearly so we can check fitment.
              </p>
            </li>
            <li className="rounded bg-white/10 p-4">
              <p className="font-bold text-white">3. Where It Sits on the Machine</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                A wider shot helps confirm left or right side and hose layout.
              </p>
            </li>
          </ol>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={siteConfig.contacts.parts.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-6 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Ah Ming ({siteConfig.contacts.parts.phoneDisplay})</span>
            </a>
            <a
              href={siteConfig.contacts.parts.phoneHref}
              className="inline-flex items-center gap-2 rounded border border-white/30 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
              <span>Call {siteConfig.contacts.parts.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right: Optional 3-Line Quick Note */}
      <div className="rounded-md border border-[#E2E6EC] bg-[#F6F7F9] p-6 sm:p-8 lg:col-span-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold uppercase text-[#111418]">
            Optional: Prepare Your WhatsApp Message
          </h2>
          <p className="mt-1 text-sm text-[#374151]">
            Leave anything blank if you are not sure—just attach your photos once WhatsApp opens.
          </p>
        </div>

        <div>
          <label htmlFor="fmp-machine" className="block text-xs font-semibold text-[#111418]">
            Machine Brand &amp; Model (optional)
          </label>
          <input
            id="fmp-machine"
            type="text"
            value={machineModel}
            onChange={(e) => setMachineModel(e.target.value)}
            placeholder="e.g. Komatsu PC20, Kubota U30"
            className="mt-1.5 w-full rounded border border-[#D0D7E2] bg-white px-3 py-2.5 text-sm text-[#111418]"
          />
        </div>

        <div>
          <label htmlFor="fmp-part" className="block text-xs font-semibold text-[#111418]">
            Part Needed (optional)
          </label>
          <input
            id="fmp-part"
            type="text"
            value={partNeeded}
            onChange={(e) => setPartNeeded(e.target.value)}
            placeholder="e.g. Travel motor, rubber track, oil seal"
            className="mt-1.5 w-full rounded border border-[#D0D7E2] bg-white px-3 py-2.5 text-sm text-[#111418]"
          />
        </div>

        <div>
          <label htmlFor="fmp-location" className="block text-xs font-semibold text-[#111418]">
            Your Town / State (optional)
          </label>
          <input
            id="fmp-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Batu Caves, JB, Kuching, KK"
            className="mt-1.5 w-full rounded border border-[#D0D7E2] bg-white px-3 py-2.5 text-sm text-[#111418]"
          />
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#111418] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0B3B75]"
        >
          <MessageSquare className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
          <span>Open in WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
