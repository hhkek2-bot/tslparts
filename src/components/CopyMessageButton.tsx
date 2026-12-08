"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyMessageButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyMessageButton({
  text,
  label = "Copy Message",
  className = "",
}: CopyMessageButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 rounded border border-[#DEDCD5] bg-white px-4 py-2.5 text-sm font-medium text-[#111418] transition-colors hover:border-[#111418] hover:bg-[#F7F6F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111418] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>Copied to clipboard</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#626A70]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
