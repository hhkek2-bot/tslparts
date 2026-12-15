"use client";

import React, { useMemo, useState } from "react";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildOfficeMailtoUrl, buildPartsWhatsAppUrl } from "@/lib/contact";
import { CopyMessageButton } from "./CopyMessageButton";

interface ServiceEnquiryClientProps {
  mode: "repair" | "rental" | "delivery";
}

export function ServiceEnquiryClient({ mode }: ServiceEnquiryClientProps) {
  const [machineModel, setMachineModel] = useState("");
  const [location, setLocation] = useState("");
  const [dateOrSchedule, setDateOrSchedule] = useState("");
  const [details, setDetails] = useState("");

  const subject = useMemo(() => {
    if (mode === "repair") {
      return `Servicing & Repair Enquiry${machineModel ? ` — ${machineModel}` : ""}`;
    }
    if (mode === "rental") {
      return `Mini Excavator Rental Enquiry${location ? ` — ${location}` : ""}`;
    }
    return `Parts Delivery Quotation Enquiry${location ? ` — ${location}` : ""}`;
  }, [mode, machineModel, location]);

  const body = useMemo(() => {
    if (mode === "repair") {
      return [
        "Hello TSL Parts & Machinery Office,",
        "",
        "I would like to enquire about servicing / repairs:",
        `Machine Type & Model: ${machineModel || "To be confirmed"}`,
        `Location / Site Area: ${location || "To be confirmed"}`,
        `Preferred Timing: ${dateOrSchedule || "Flexible"}`,
        `Fault / Service Required: ${details || "To be described"}`,
      ].join("\n");
    }
    if (mode === "rental") {
      return [
        "Hello TSL Parts & Machinery Office,",
        "",
        "I would like to enquire about mini excavator rental availability:",
        `Machine Class / Attachments Needed: ${machineModel || "Mini excavator"}`,
        `Site Location: ${location || "To be confirmed"}`,
        `Required Dates / Duration: ${dateOrSchedule || "To be confirmed"}`,
        `Intended Job Scope: ${details || "To be confirmed"}`,
      ].join("\n");
    }
    return [
      "Hello Ah Ming (TSL Parts & Machinery),",
      "",
      "I would like a parts delivery quotation:",
      `Part(s) / Machine Model: ${machineModel || "To be confirmed"}`,
      `Destination (Town / Postcode / State): ${location || "Malaysia"}`,
      `Notes / Urgency: ${details || "Please advise courier or freight options."}`,
    ].join("\n");
  }, [mode, machineModel, location, dateOrSchedule, details]);

  const actionHref =
    mode === "delivery"
      ? `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(body)}`
      : buildOfficeMailtoUrl(subject, body);

  const whatsappDirectHref =
    mode === "rental"
      ? `${siteConfig.contacts.machines.whatsappBaseUrl}?text=${encodeURIComponent(body)}`
      : `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(body)}`;

  return (
    <div className="rounded-md border border-[#DEDCD5] bg-white p-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="svc-model"
            className="block text-xs font-semibold text-[#111418]"
          >
            {mode === "repair"
              ? "Machine Brand & Model"
              : mode === "rental"
              ? "Preferred Tonnage Class / Attachments"
              : "Part Name, Part No. or Machine Model"}
          </label>
          <input
            id="svc-model"
            type="text"
            value={machineModel}
            onChange={(e) => setMachineModel(e.target.value)}
            placeholder={
              mode === "repair"
                ? "e.g. Yanmar ViO35, Kubota, Forklift"
                : mode === "rental"
                ? "e.g. 3-tonne mini excavator with digging bucket"
                : "e.g. Rubber tracks 300x52.5x84, final drive"
            }
            className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>

        <div>
          <label
            htmlFor="svc-location"
            className="block text-xs font-semibold text-[#111418]"
          >
            {mode === "delivery"
              ? "Delivery Destination (Peninsular, Sabah or Sarawak)"
              : "Machine / Site Location"}
          </label>
          <input
            id="svc-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={
              mode === "delivery"
                ? "e.g. Kuching, Miri, Kota Kinabalu, Johor Bahru"
                : "e.g. Rawang, Selayang, Batu Caves"
            }
            className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>
      </div>

      {mode !== "delivery" && (
        <div>
          <label
            htmlFor="svc-date"
            className="block text-xs font-semibold text-[#111418]"
          >
            {mode === "rental"
              ? "Required Start Date & Estimated Duration"
              : "Preferred Assessment Timing"}
          </label>
          <input
            id="svc-date"
            type="text"
            value={dateOrSchedule}
            onChange={(e) => setDateOrSchedule(e.target.value)}
            placeholder={
              mode === "rental"
                ? "e.g. 15 Dec – 22 Dec (1 week)"
                : "e.g. This week / urgent breakdown"
            }
            className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="svc-details"
          className="block text-xs font-semibold text-[#111418]"
        >
          {mode === "repair"
            ? "Fault Description or Service Needed"
            : mode === "rental"
            ? "Job Scope & Site Access Notes"
            : "Item Quantities, Weight Estimate or Packing Notes (Optional)"}
        </label>
        <textarea
          id="svc-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={
            mode === "repair"
              ? "e.g. Hydraulic track losing power on left side, oil leak on boom cylinder..."
              : mode === "rental"
              ? "e.g. Trenching for drainage pipework, narrow access..."
              : "Share rough item size or preferred transport arrangement if known."
          }
          className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
        />
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        {mode === "delivery" ? (
          <a
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Ah Ming</span>
          </a>
        ) : (
          <>
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>
                {mode === "rental"
                  ? "WhatsApp Miss Tan (Rental)"
                  : "WhatsApp Ah Ming (Repairs & Parts)"}
              </span>
            </a>
            <a
              href={actionHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-[#0B3B75] bg-white px-5 py-3 text-sm font-semibold text-[#0B3B75] hover:bg-[#F1F4F8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Office</span>
            </a>
          </>
        )}
        <CopyMessageButton text={body} label="Copy Enquiry Text" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDCD5] pt-3 text-xs text-[#626A70]">
        {mode === "delivery" ? (
          <a
            href={buildPartsWhatsAppUrl({ pageUrl: "/delivery/" })}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#111418] hover:underline tabular-nums"
          >
            Parts desk: {siteConfig.contacts.parts.contactName} ({siteConfig.contacts.parts.phoneDisplay})
          </a>
        ) : (
          <a
            href={
              mode === "rental"
                ? siteConfig.contacts.machines.phoneHref
                : siteConfig.contacts.parts.phoneHref
            }
            className="inline-flex items-center gap-1.5 font-semibold text-[#0B3B75] hover:underline tabular-nums"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {mode === "rental"
                ? `Call Miss Tan: ${siteConfig.contacts.machines.phoneDisplay}`
                : `Call Ah Ming: ${siteConfig.contacts.parts.phoneDisplay}`}
            </span>
          </a>
        )}
        <span>
          {mode === "delivery"
            ? "Opens WhatsApp directly with Ah Ming."
            : `Email: ${siteConfig.contacts.office.email}`}
        </span>
      </div>
    </div>
  );
}
