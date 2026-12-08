"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Camera, MessageSquare, Phone, Plus } from "lucide-react";
import { partCategories } from "@/data/categories";
import { siteConfig } from "@/data/site";
import { buildPartsWhatsAppMessage, buildPartsWhatsAppUrl } from "@/lib/contact";
import { CopyMessageButton } from "./CopyMessageButton";
import { useQuoteTray } from "./QuoteTrayProvider";

export function FindMyPartClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "single";
  const { addItem } = useQuoteTray();
  const [enquiryMode, setEnquiryMode] = useState<"single" | "trade">(
    initialType === "trade" ? "trade" : "single"
  );
  const [machineBrandModel, setMachineBrandModel] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [partNameOrNumber, setPartNameOrNumber] = useState("");
  const [conditionPref, setConditionPref] = useState("Used or best available option");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [notes, setNotes] = useState("");

  const combinedNotes = useMemo(() => {
    const parts: string[] = [];
    if (enquiryMode === "trade") parts.push("Enquiry Type: Workshop / Trade Quotation");
    if (categoryName) parts.push(`Category: ${categoryName}`);
    if (conditionPref) parts.push(`Condition Preference: ${conditionPref}`);
    if (notes.trim()) parts.push(`Notes / List:\n${notes.trim()}`);
    return parts.join("\n");
  }, [enquiryMode, categoryName, conditionPref, notes]);

  const message = useMemo(
    () =>
      buildPartsWhatsAppMessage({
        itemName:
          partNameOrNumber.trim() ||
          (enquiryMode === "trade"
            ? "Workshop / Trade Parts List"
            : "Part Identification & Sourcing"),
        machineModel: machineBrandModel.trim() || "Not sure / will send nameplate photo",
        location: deliveryLocation.trim() || undefined,
        notes: combinedNotes || undefined,
        pageUrl: "/find-my-part/",
      }),
    [partNameOrNumber, enquiryMode, machineBrandModel, deliveryLocation, combinedNotes]
  );

  const whatsappUrl = useMemo(
    () =>
      buildPartsWhatsAppUrl({
        itemName:
          partNameOrNumber.trim() ||
          (enquiryMode === "trade"
            ? "Workshop / Trade Parts List"
            : "Part Identification & Sourcing"),
        machineModel: machineBrandModel.trim() || "Not sure / will send nameplate photo",
        location: deliveryLocation.trim() || undefined,
        notes: combinedNotes || undefined,
        pageUrl: "/find-my-part/",
      }),
    [partNameOrNumber, enquiryMode, machineBrandModel, deliveryLocation, combinedNotes]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Form Builder */}
      <div className="rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8 lg:col-span-7 space-y-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setEnquiryMode("single")}
            className={`rounded border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
              enquiryMode === "single"
                ? "border-[#0B3B75] bg-[#0B3B75] text-white"
                : "border-[#D0D7E2] bg-[#F1F4F8] text-[#111418]"
            }`}
          >
            Find a Part / Photo ID
          </button>
          <button
            type="button"
            onClick={() => setEnquiryMode("trade")}
            className={`rounded border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
              enquiryMode === "trade"
                ? "border-[#0B3B75] bg-[#0B3B75] text-white"
                : "border-[#D0D7E2] bg-[#F1F4F8] text-[#111418]"
            }`}
          >
            Trade / Workshop Parts List
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fmp-machine"
              className="block text-xs font-semibold text-[#111418]"
            >
              Machine Brand &amp; Model (if known)
            </label>
            <input
              id="fmp-machine"
              type="text"
              value={machineBrandModel}
              onChange={(e) => setMachineBrandModel(e.target.value)}
              placeholder="e.g. Kubota U30-3, Yanmar ViO35, unknown"
              className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
            />
          </div>

          <div>
            <label
              htmlFor="fmp-category"
              className="block text-xs font-semibold text-[#111418]"
            >
              Part Category (Optional)
            </label>
            <select
              id="fmp-category"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="mt-1.5 w-full rounded border border-[#DEDCD5] bg-white px-3 py-2.5 text-sm text-[#111418]"
            >
              <option value="">Not sure / Mixed list</option>
              {partCategories.map((cat) => (
                <option key={cat.slug} value={cat.name}>
                  {cat.name}
                </option>
              ))}
              <option value="Other Machine Parts (Dumper / Tractor / Forklift)">
                Other (Dumper / Tractor / Forklift)
              </option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fmp-part"
              className="block text-xs font-semibold text-[#111418]"
            >
              {enquiryMode === "trade"
                ? "Summary / Project Reference"
                : "Part Name or Part Number (if known)"}
            </label>
            <input
              id="fmp-part"
              type="text"
              value={partNameOrNumber}
              onChange={(e) => setPartNameOrNumber(e.target.value)}
              placeholder={
                enquiryMode === "trade"
                  ? "e.g. Workshop overhaul list (5 items)"
                  : "e.g. Travel motor, rubber track 300x52.5x84"
              }
              className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
            />
          </div>

          <div>
            <label
              htmlFor="fmp-condition"
              className="block text-xs font-semibold text-[#111418]"
            >
              Condition Preference
            </label>
            <select
              id="fmp-condition"
              value={conditionPref}
              onChange={(e) => setConditionPref(e.target.value)}
              className="mt-1.5 w-full rounded border border-[#DEDCD5] bg-white px-3 py-2.5 text-sm text-[#111418]"
            >
              <option value="Used or best available option">Used or best available option</option>
              <option value="Used original component preferred">Used original component preferred</option>
              <option value="Reconditioned">Reconditioned</option>
              <option value="New / aftermarket replacement">New / aftermarket replacement</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="fmp-location"
            className="block text-xs font-semibold text-[#111418]"
          >
            Delivery Location (Peninsular Malaysia, Sabah or Sarawak)
          </label>
          <input
            id="fmp-location"
            type="text"
            value={deliveryLocation}
            onChange={(e) => setDeliveryLocation(e.target.value)}
            placeholder="e.g. Batu Caves pickup, Ipoh, Johor Bahru, Kuching, Kota Kinabalu"
            className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>

        <div>
          <label
            htmlFor="fmp-notes"
            className="block text-xs font-semibold text-[#111418]"
          >
            {enquiryMode === "trade"
              ? "Parts List, Quantities & Machine Models"
              : "Symptoms, Measurements or Notes (Don't worry if you're unsure)"}
          </label>
          <textarea
            id="fmp-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              enquiryMode === "trade"
                ? "1. Final drive x1 (Kubota KX080-3)\n2. Bottom rollers x6\n3. Bucket pins..."
                : "Describe where the part sits on the machine, bolt count, or dimensions if measured."
            }
            className="mt-1.5 w-full rounded border border-[#DEDCD5] px-3 py-2.5 text-sm text-[#111418] placeholder:text-[#626A70]"
          />
        </div>

        <div className="space-y-3 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#E0B422] px-5 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Continue in WhatsApp with Ah Ming</span>
          </a>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <CopyMessageButton text={message} label="Copy Formatted Message" />
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: `custom-fmp-${Date.now()}`,
                  name: partNameOrNumber.trim() || "Custom part enquiry",
                  machineModel: machineBrandModel.trim() || undefined,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded border border-[#DEDCD5] bg-[#F7F6F2] px-4 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add to Enquiry List</span>
            </button>
          </div>

          <p className="text-xs leading-relaxed text-[#626A70]">
            Opening WhatsApp prepares your enquiry text—it is not submitted until you send it in WhatsApp. Once the chat opens, attach your part and nameplate photos directly there.
          </p>
        </div>
      </div>

      {/* Right: 3-Photo WhatsApp Guide */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="rounded-md border border-[#0B3B75] bg-[#0B3B75] p-6 text-white">
          <div className="flex items-center gap-2 text-white">
            <Camera className="h-5 w-5 text-[#E0B422]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              Not Sure What the Part Is Called?
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
            This website does not upload photos on its own—open WhatsApp to attach photos directly in your chat with {siteConfig.contacts.parts.contactName}. Taking these three photos saves time:
          </p>
          <ol className="mt-4 space-y-3 text-sm">
            <li className="rounded border border-white/15 bg-white/10 p-3.5">
              <p className="font-bold text-white">1. Machine or Engine Nameplate</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                Photograph the metal serial plate on the excavator frame, pump housing, or engine block so we can verify the exact series.
              </p>
            </li>
            <li className="rounded border border-white/15 bg-white/10 p-3.5">
              <p className="font-bold text-white">2. Old Part Beside a Tape Measure</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                Show bolt holes, shaft splines, hose ports, or pin diameters clearly against a ruler or measuring tape.
              </p>
            </li>
            <li className="rounded border border-white/15 bg-white/10 p-3.5">
              <p className="font-bold text-white">3. Where It Sits on the Machine</p>
              <p className="mt-1 text-xs text-[#E2E8F0]">
                A wider photo showing where the part connects helps confirm left/right side and orientation.
              </p>
            </li>
          </ol>

          <div className="mt-5 border-t border-white/15 pt-4 text-xs text-[#E2E8F0]">
            <a
              href={siteConfig.contacts.parts.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              <Phone className="h-3.5 w-3.5 text-[#E0B422]" aria-hidden="true" />
              <span>
                Prefer to call? {siteConfig.contacts.parts.contactName}:{" "}
                {siteConfig.contacts.parts.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
