"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface PartsSearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  buttonLabel?: string;
}

export function PartsSearchBar({
  initialQuery = "",
  placeholder = "Search part name, part number, brand or model (e.g. final drive, hydraulic pump, PC20)...",
  buttonLabel = "Search",
}: PartsSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/spare-parts/");
      return;
    }
    router.push(`/spare-parts/?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search spare parts"
      className="flex items-center gap-3 border-b border-[#D0D7E2] pb-2 focus-within:border-[#111418]"
    >
      <Search className="h-4 w-4 shrink-0 text-[#525D6B]" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search by part name, part number, machine brand or model"
        className="w-full bg-transparent py-2.5 text-base text-[#111418] placeholder:text-[#4B5563] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded bg-[#111418] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3B75]"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
