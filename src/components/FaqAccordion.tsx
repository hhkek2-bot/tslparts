"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D0D7E2] border-y border-[#D0D7E2]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0B3B75]"
            >
                <span className="text-sm font-semibold text-[#111418] sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#4B5563] transition-transform ${
                  isOpen ? "rotate-180 text-[#0B3B75]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 text-sm sm:text-base leading-relaxed text-[#374151]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
