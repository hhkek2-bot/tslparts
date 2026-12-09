"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useQuoteTray } from "./QuoteTrayProvider";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, setIsOpen } = useQuoteTray();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111418]"
        >
          <Image
            src={siteConfig.logoPath}
            alt="TSL Parts & Machinery logo"
            width={38}
            height={40}
            priority
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap font-display text-lg font-extrabold uppercase tracking-wide text-[#111418] sm:text-xl">
            {siteConfig.shortName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href || pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-8"
                    : "text-[#374151] hover:text-[#111418]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="whitespace-nowrap text-sm font-semibold text-[#0B3B75] transition-colors hover:text-[#111418]"
              aria-label={`Open parts enquiry list (${items.length} items)`}
            >
              Quote List ({items.length})
            </button>
          )}

          <a
            href={siteConfig.webstore.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1 rounded border border-[#0B3B75] bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#0B3B75] transition-colors hover:bg-[#0B3B75] hover:text-white"
          >
            <span>{siteConfig.webstore.storeLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.contacts.parts.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex whitespace-nowrap items-center rounded bg-[#E0B422] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111418] transition-colors hover:bg-[#C89D18]"
          >
            WhatsApp Parts
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-1.5 text-[#111418] xl:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E6EC] bg-white px-4 py-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#111418] hover:text-[#0B3B75]"
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2.5 pt-3">
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1 rounded border border-[#0B3B75] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0B3B75]"
              >
                <span>{siteConfig.webstore.storeLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contacts.parts.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded bg-[#E0B422] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#111418]"
              >
                WhatsApp Parts
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
