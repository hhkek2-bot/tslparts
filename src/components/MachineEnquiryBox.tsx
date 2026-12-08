"use client";

import React, { useMemo, useState } from "react";
import { CalendarCheck, MessageSquare, Phone, Truck } from "lucide-react";
import type { MachineRecord } from "@/data/machines";
import { siteConfig } from "@/data/site";
import {
  buildMachineWhatsAppMessage,
  buildMachineWhatsAppUrl,
} from "@/lib/contact";
import { CopyMessageButton } from "./CopyMessageButton";

export function MachineEnquiryBox({ machine }: { machine: MachineRecord }) {
  const [actionType, setActionType] = useState<"ask" | "inspect" | "delivery">("ask");
  const [location, setLocation] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const pageUrl = `/machines/${machine.slug}/`;

  const message = useMemo(
    () =>
      buildMachineWhatsAppMessage({
        actionType,
        machineName: machine.title,
        stockId: machine.stockId,
        location: location.trim() || undefined,
        preferredDate: preferredDate.trim() || undefined,
        notes: notes.trim() || undefined,
        pageUrl,
      }),
    [actionType, machine.title, machine.stockId, location, preferredDate, notes, pageUrl]
  );

  const whatsappUrl = useMemo(
    () =>
      buildMachineWhatsAppUrl({
        actionType,
        machineName: machine.title,
        stockId: machine.stockId,
        location: location.trim() || undefined,
        preferredDate: preferredDate.trim() || undefined,
        notes: notes.trim() || undefined,
        pageUrl,
      }),
    [actionType, machine.title, machine.stockId, location, preferredDate, notes, pageUrl]
  );

  return (
    <div className="rounded-md border border-[#DEDCD5] bg-white p-5 space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setActionType("ask")}
            className={`rounded border px-2.5 py-2 text-xs font-semibold transition-colors ${
              actionType === "ask"
                ? "border-[#0B3B75] bg-[#0B3B75] text-white"
                : "border-[#D0D7E2] bg-[#F1F4F8] text-[#111418]"
            }`}
          >
            Ask About Machine
          </button>
          <button
            type="button"
            onClick={() => setActionType("inspect")}
            className={`rounded border px-2.5 py-2 text-xs font-semibold transition-colors ${
              actionType === "inspect"
                ? "border-[#0B3B75] bg-[#0B3B75] text-white"
                : "border-[#D0D7E2] bg-[#F1F4F8] text-[#111418]"
            }`}
          >
            Arrange Inspection
          </button>
          <button
            type="button"
            onClick={() => setActionType("delivery")}
            className={`rounded border px-2.5 py-2 text-xs font-semibold transition-colors ${
              actionType === "delivery"
                ? "border-[#0B3B75] bg-[#0B3B75] text-white"
                : "border-[#D0D7E2] bg-[#F1F4F8] text-[#111418]"
            }`}
        >
          Delivery Quote
        </button>
      </div>

      {actionType === "inspect" && (
        <div>
          <label
            htmlFor="inspect-date"
            className="block text-xs font-semibold text-[#111418]"
          >
            Preferred Yard Visit Date (Batu Caves)
          </label>
          <input
            id="inspect-date"
            type="text"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            placeholder="e.g. This Thursday morning"
            className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418]"
          />
        </div>
      )}

      {actionType === "delivery" && (
        <div>
          <label
            htmlFor="delivery-site"
            className="block text-xs font-semibold text-[#111418]"
          >
            Delivery Destination (Town / State)
          </label>
          <input
            id="delivery-site"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Kuantan, Pahang or Port Klang"
            className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418]"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="machine-notes"
          className="block text-xs font-semibold text-[#111418]"
        >
          Questions or Attachment Requirements (Optional)
        </label>
        <textarea
          id="machine-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Confirm bucket width, breaker piping, or current inspection status"
          className="mt-1 w-full rounded border border-[#DEDCD5] px-3 py-2 text-sm text-[#111418]"
        />
      </div>

      <div className="space-y-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
        >
          {actionType === "inspect" ? (
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          ) : actionType === "delivery" ? (
            <Truck className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {actionType === "inspect"
              ? "Arrange an Inspection (WhatsApp Miss Tan)"
              : actionType === "delivery"
              ? "Request a Delivery Quote (WhatsApp Miss Tan)"
              : "Ask About This Machine (WhatsApp Miss Tan)"}
          </span>
        </a>

        <CopyMessageButton
          text={message}
          label="Copy Machine Enquiry"
          className="w-full"
        />
      </div>

      <div className="border-t border-[#DEDCD5] pt-3 text-xs text-[#626A70]">
        <a
          href={siteConfig.contacts.machines.phoneHref}
          className="inline-flex items-center gap-1.5 font-semibold text-[#111418] hover:underline"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Call {siteConfig.contacts.machines.contactName}:{" "}
            {siteConfig.contacts.machines.phoneDisplay}
          </span>
        </a>
      </div>
    </div>
  );
}
