"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Camera, MessageSquare, RotateCcw, Search } from "lucide-react";
import { partCategories, type PartCategory } from "@/data/categories";
import { mediaAssets } from "@/data/media";
import type { PartRecord } from "@/data/parts";
import { buildPartsWhatsAppUrl } from "@/lib/contact";
import { PartCard } from "./PartCard";
import { MediaFrame } from "./MediaFrame";
import { useQuoteTray } from "./QuoteTrayProvider";

interface PartsCatalogueClientProps {
  parts: PartRecord[];
  lockedCategory?: PartCategory;
}

export function PartsCatalogueClient({
  parts,
  lockedCategory,
}: PartsCatalogueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { addItem } = useQuoteTray();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [categorySlug, setCategorySlug] = useState(
    lockedCategory?.slug || searchParams.get("category") || "all"
  );
  const [brand, setBrand] = useState(searchParams.get("brand") || "all");
  const [condition, setCondition] = useState(searchParams.get("condition") || "all");
  const [availability, setAvailability] = useState(
    searchParams.get("availability") || "all"
  );
  const [machineType, setMachineType] = useState(
    searchParams.get("machineType") || "all"
  );

  function syncUrl(next: {
    q: string;
    category: string;
    brand: string;
    condition: string;
    availability: string;
    machineType: string;
  }) {
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (!lockedCategory && next.category !== "all") params.set("category", next.category);
    if (next.brand !== "all") params.set("brand", next.brand);
    if (next.condition !== "all") params.set("condition", next.condition);
    if (next.availability !== "all") params.set("availability", next.availability);
    if (next.machineType !== "all") params.set("machineType", next.machineType);

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function handleReset() {
    const resetState = {
      q: "",
      category: lockedCategory?.slug || "all",
      brand: "all",
      condition: "all",
      availability: "all",
      machineType: "all",
    };
    setQuery("");
    setCategorySlug(resetState.category);
    setBrand("all");
    setCondition("all");
    setAvailability("all");
    setMachineType("all");
    syncUrl(resetState);
  }

  const brandOptions = useMemo(() => {
    const set = new Set<string>();
    parts.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [parts]);

  const machineTypeOptions = useMemo(() => {
    const set = new Set<string>();
    parts.forEach((p) => set.add(p.machineType));
    return Array.from(set).sort();
  }, [parts]);

  const filteredParts = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return parts.filter((part) => {
      if (categorySlug !== "all" && part.categorySlug !== categorySlug) return false;
      if (brand !== "all" && part.brand !== brand) return false;
      if (condition !== "all" && part.condition !== condition) return false;
      if (availability !== "all" && part.availability !== availability) return false;
      if (machineType !== "all" && part.machineType !== machineType) return false;

      if (qLower) {
        const cat = partCategories.find((c) => c.slug === part.categorySlug);
        const haystack = [
          part.name,
          part.stockId,
          part.partNumber || "",
          part.brand || "",
          part.machineType,
          ...part.compatibleMachines,
          part.identificationDetails,
          cat?.name || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }

      return true;
    });
  }, [parts, query, categorySlug, brand, condition, availability, machineType]);

  const matchingCategories = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    if (!qLower) return partCategories;
    return partCategories.filter((cat) => {
      const hay = [
        cat.name,
        cat.summary,
        ...cat.commonComponents,
        ...cat.searchKeywords,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(qLower);
    });
  }, [query]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    (!lockedCategory && categorySlug !== "all") ||
    brand !== "all" ||
    condition !== "all" ||
    availability !== "all" ||
    machineType !== "all";

  const quickWhatsAppUrl = buildPartsWhatsAppUrl({
    itemName: query.trim() || lockedCategory?.name || "Spare part sourcing",
    notes: query.trim()
      ? `Searched on website for: "${query.trim()}"`
      : undefined,
    pageUrl: pathname,
  });

  return (
    <div className="space-y-8">
      {/* Search & Filter Toolbar */}
      <div className="rounded-md border border-[#DEDCD5] bg-white p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#626A70]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const nextQ = e.target.value;
                setQuery(nextQ);
                syncUrl({
                  q: nextQ,
                  category: categorySlug,
                  brand,
                  condition,
                  availability,
                  machineType,
                });
              }}
              placeholder="Search part name, part no., brand or model..."
              aria-label="Filter parts by name, part number, brand or model"
              className="w-full rounded border border-[#DEDCD5] bg-[#F7F6F2] py-2.5 pl-9 pr-3 text-sm text-[#111418] placeholder:text-[#626A70] focus:border-[#111418] focus:bg-white focus:outline-none"
            />
          </div>

          {!lockedCategory && (
            <div className="md:col-span-3">
              <select
                value={categorySlug}
                onChange={(e) => {
                  const val = e.target.value;
                  setCategorySlug(val);
                  syncUrl({
                    q: query,
                    category: val,
                    brand,
                    condition,
                    availability,
                    machineType,
                  });
                }}
                aria-label="Filter by part category"
                className="w-full rounded border border-[#DEDCD5] bg-white px-3 py-2.5 text-sm text-[#111418]"
              >
                <option value="all">All Categories</option>
                {partCategories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className={lockedCategory ? "md:col-span-3" : "md:col-span-2"}>
            <select
              value={condition}
              onChange={(e) => {
                const val = e.target.value;
                setCondition(val);
                syncUrl({
                  q: query,
                  category: categorySlug,
                  brand,
                  condition: val,
                  availability,
                  machineType,
                });
              }}
              aria-label="Filter by condition"
              className="w-full rounded border border-[#DEDCD5] bg-white px-3 py-2.5 text-sm text-[#111418]"
            >
              <option value="all">All Conditions</option>
              <option value="used">Used</option>
              <option value="reconditioned">Reconditioned</option>
              <option value="new">New</option>
              <option value="unspecified">Unspecified</option>
            </select>
          </div>

          <div className={lockedCategory ? "md:col-span-4" : "md:col-span-2"}>
            <select
              value={availability}
              onChange={(e) => {
                const val = e.target.value;
                setAvailability(val);
                syncUrl({
                  q: query,
                  category: categorySlug,
                  brand,
                  condition,
                  availability: val,
                  machineType,
                });
              }}
              aria-label="Filter by availability"
              className="w-full rounded border border-[#DEDCD5] bg-white px-3 py-2.5 text-sm text-[#111418]"
            >
              <option value="all">All Availability</option>
              <option value="available">Available</option>
              <option value="sourcing">Sourcing / Order</option>
              <option value="confirmation-required">Confirmation Required</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        {(brandOptions.length > 0 || machineTypeOptions.length > 0 || hasActiveFilters) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#DEDCD5] pt-3">
            <div className="flex flex-wrap items-center gap-2">
              {brandOptions.length > 0 && (
                <select
                  value={brand}
                  onChange={(e) => {
                    const val = e.target.value;
                    setBrand(val);
                    syncUrl({
                      q: query,
                      category: categorySlug,
                      brand: val,
                      condition,
                      availability,
                      machineType,
                    });
                  }}
                  aria-label="Filter by manufacturer or brand"
                  className="rounded border border-[#DEDCD5] bg-[#F7F6F2] px-2.5 py-1.5 text-xs text-[#111418]"
                >
                  <option value="all">All Brands</option>
                  {brandOptions.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              )}

              {machineTypeOptions.length > 0 && (
                <select
                  value={machineType}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMachineType(val);
                    syncUrl({
                      q: query,
                      category: categorySlug,
                      brand,
                      condition,
                      availability,
                      machineType: val,
                    });
                  }}
                  aria-label="Filter by machine type"
                  className="rounded border border-[#DEDCD5] bg-[#F7F6F2] px-2.5 py-1.5 text-xs text-[#111418]"
                >
                  <option value="all">All Machine Types</option>
                  {machineTypeOptions.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded border border-[#DEDCD5] px-3 py-1.5 text-xs font-semibold text-[#111418] hover:border-[#111418]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results Area */}
      {parts.length === 0 ? (
        <div className="space-y-8">
          <div className="rounded-md border border-[#DEDCD5] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block rounded bg-[#0B3B75] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Direct Yard &amp; Sourcing Desk
                </span>
                <h2 className="font-display text-2xl font-bold uppercase text-[#111418] sm:text-3xl">
                  {query.trim()
                    ? `Check availability for "${query.trim()}"`
                    : "Confirm current stock directly with Ah Ming"}
                </h2>
                <p className="text-sm leading-relaxed text-[#626A70]">
                  Online itemised stock listings are being added from our Batu Caves yard. Send us your machine model, part name, part number, or a clear photo so we can confirm exact fitment, condition, and quotation.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Ask Ah Ming on WhatsApp</span>
                </a>
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: `search-${Date.now()}`,
                        name: query.trim(),
                      })
                    }
                    className="inline-flex items-center justify-center rounded border border-[#DEDCD5] bg-[#F7F6F2] px-5 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
                  >
                    Add &ldquo;{query.trim()}&rdquo; to Enquiry List
                  </button>
                )}
              </div>
            </div>
          </div>

          {!lockedCategory && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
                  {query.trim()
                    ? `Matching Part Categories (${matchingCategories.length})`
                    : "Browse Parts by Component Category"}
                </h2>
                <Link
                  href="/find-my-part/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111418] hover:underline"
                >
                  <Camera className="h-4 w-4 text-[#0B3B75]" aria-hidden="true" />
                  <span>Not sure what it&apos;s called? Send a photo</span>
                </Link>
              </div>

              {matchingCategories.length === 0 ? (
                <div className="rounded-md border border-dashed border-[#DEDCD5] bg-white p-8 text-center">
                  <p className="text-base font-semibold text-[#111418]">
                    No category matched &ldquo;{query.trim()}&rdquo;.
                  </p>
                  <p className="mt-1 text-sm text-[#626A70]">
                    Many parts go by different names or OEM numbers. Send the part name or photo directly to Ah Ming.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-2.5 text-sm font-bold text-[#111418]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Send Query on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded border border-[#DEDCD5] bg-white px-5 py-2.5 text-sm font-semibold text-[#111418]"
                    >
                      Show All Categories
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {matchingCategories.map((cat) => (
                    <article
                      key={cat.slug}
                      className="flex flex-col overflow-hidden rounded-md border border-[#D0D7E2] bg-white p-4 transition-shadow hover:shadow-md"
                    >
                      <Link href={`/spare-parts/${cat.slug}/`} className="block">
                        <MediaFrame
                          src={mediaAssets[cat.slug]?.src}
                          alt={mediaAssets[cat.slug]?.alt || cat.name}
                          hasRealPhoto={Boolean(mediaAssets[cat.slug]?.hasRealPhoto)}
                          illustration={cat.illustration}
                          badgeText=""
                        />
                      </Link>
                      <h3 className="mt-4 font-display text-xl font-bold text-[#111418]">
                        <Link
                          href={`/spare-parts/${cat.slug}/`}
                          className="hover:underline"
                        >
                          {cat.name}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm text-[#626A70]">{cat.summary}</p>
                      <ul className="mt-3 space-y-1 text-xs text-[#111418]">
                        {cat.commonComponents.slice(0, 3).map((comp) => (
                          <li key={comp} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E0B422]" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#DEDCD5]">
                        <Link
                          href={`/spare-parts/${cat.slug}/`}
                          className="text-xs font-bold uppercase tracking-wide text-[#111418] hover:underline"
                        >
                          View Checklist &amp; Enquire →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ) : filteredParts.length === 0 ? (
        <div className="rounded-md border border-dashed border-[#DEDCD5] bg-white p-8 text-center">
          <p className="font-display text-2xl font-bold text-[#111418]">
            No matching parts found for your current filters
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#626A70]">
            Try resetting filters, or ask Ah Ming directly on WhatsApp—not every item in the Batu Caves yard is listed online yet.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded border border-[#DEDCD5] bg-white px-5 py-2.5 text-sm font-semibold text-[#111418] hover:border-[#111418]"
            >
              Reset All Filters
            </button>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-2.5 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ask Ah Ming on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredParts.map((part) => (
            <PartCard key={part.stockId} part={part} />
          ))}
        </div>
      )}
    </div>
  );
}
