"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Camera, MessageSquare, Phone, Plus } from "lucide-react";
import type { PartRecord } from "@/data/parts";
import { siteConfig } from "@/data/site";
import { buildPartsWhatsAppMessage, buildPartsWhatsAppUrl } from "@/lib/contact";
import { CopyMessageButton } from "./CopyMessageButton";
import { useQuoteTray } from "./QuoteTrayProvider";

export function PartEnquiryBox({ part }: { part: PartRecord }) {
  const { addItem } = useQuoteTray();
  const [machineModel, setMachineModel] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [location, setLocation] = useState("");

  const pageUrl = `/parts/${part.slug}/`;

  const message = useMemo(
    () =>
      buildPartsWhatsAppMessage({
        itemName: part.name,
        stockId: part.stockId,
        partNumber: part.partNumber || undefined,
        machineModel: machineModel.trim() || undefined,
        quantity: quantity.trim() || undefined,
        location: location.trim() || undefined,
        pageUrl,
      }),
    [part.name, part.stockId, part.partNumber, machineModel, quantity, location, pageUrl]
  );

  const whatsappUrl = useMemo(
    () =>
      buildPartsWhatsAppUrl({
        itemName: part.name,
        stockId: part.stockId,
        partNumber: part.partNumber || undefined,
        machineModel: machineModel.trim() || undefined,
        quantity: quantity.trim() || undefined,
        location: location.trim() || undefined,
        pageUrl,
      }),
    [part.name, part.stockId, part.partNumber, machineModel, quantity, location, pageUrl]
  );

  const isUnavailable = part.availability === "sold" || part.availability === "reserved";

  return (
    <div className="rounded-md border border-[#DEDCD5] bg-white p-5 space-y-4">
      {isUnavailable && (
        <div className="rounded border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
          <strong>Status notice:</strong> This unit is currently marked{" "}
          <span className="uppercase font-semibold">{part.availability}</span>. You can
          still enquire with Ah Ming to confirm whether a similar unit can be sourced.
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="part-machine-model"
            className="block text-xs font-semibold text-[#111418]"
          >
            Your Machine Brand &amp; Model (Optional)
          </label>
          <input
            id="part-machine-model"
            type="text"
            value={machineModel}
            onChange={(e) => setMachineModel(e.target.value)}
            placeholder="e.g. Kubota KX080-3 / Yanmar ViO35"
            className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>

        <div>
          <label
            htmlFor="part-qty"
            className="block text-xs font-semibold text-[#111418]"
          >
            Quantity
          </label>
          <input
            id="part-qty"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="part-delivery-loc"
          className="block text-xs font-semibold text-[#111418]"
        >
          Delivery Location (Optional — Peninsular, Sabah or Sarawak)
        </label>
        <input
          id="part-delivery-loc"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Klang, Ipoh, Kuching, Tawau"
          className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418] placeholder:text-[#626A70]"
        />
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-sm font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>
            {isUnavailable
              ? "Ask Ah Ming About Alternatives (WhatsApp)"
              : "Enquire About This Part (Continue in WhatsApp)"}
          </span>
        </a>

        <div className="grid gap-2 sm:grid-cols-2">
          <CopyMessageButton text={message} label="Copy Enquiry Text" />
          <button
            type="button"
            onClick={() =>
              addItem({
                id: part.stockId,
                name: part.name,
                stockId: part.stockId,
                partNumber: part.partNumber,
                machineModel: machineModel.trim() || undefined,
                quantity: Number(quantity) || 1,
                url: pageUrl,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded border border-[#DEDCD5] bg-[#F7F6F2] px-4 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add to Enquiry List</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDCD5] pt-3 text-xs text-[#626A70]">
          <a
            href={siteConfig.contacts.parts.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#111418] hover:underline"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call {siteConfig.contacts.parts.contactName}: {siteConfig.contacts.parts.phoneDisplay}</span>
          </a>
          <Link
            href="/find-my-part/"
            className="inline-flex items-center gap-1.5 font-semibold text-[#111418] hover:underline"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send Us Your Model or a Photo</span>
          </Link>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-[#626A70]">
        Opening WhatsApp does not send a message automatically until you press send inside WhatsApp. You can attach part or nameplate photos directly in the chat.
      </p>
    </div>
  );
}
