"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { localizedContent } from "@/data/translations";
import { useQuoteTray } from "./QuoteTrayProvider";

function getLocaleTargets(pathname: string) {
  const isMs = pathname === "/ms" || pathname.startsWith("/ms/");
  const isZh = pathname === "/zh" || pathname.startsWith("/zh/");
  const cleanBase = pathname.replace(/^\/(ms|zh)(?=\/|$)/, "") || "/";

  let suffix = "";
  if (cleanBase.startsWith("/spare-parts")) suffix = "spare-parts/";
  else if (cleanBase.startsWith("/used-mini-excavators")) suffix = "used-mini-excavators/";

  return {
    activeLang: isMs ? "ms" : isZh ? "zh" : "en",
    enHref: `/${suffix}`,
    msHref: `/ms/${suffix}`,
    zhHref: `/zh/${suffix}`,
  } as const;
}

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, setIsOpen } = useQuoteTray();
  const { activeLang, enHref, msHref, zhHref } = getLocaleTargets(pathname);

  const navItems =
    activeLang === "ms"
      ? localizedContent.ms.nav
      : activeLang === "zh"
        ? localizedContent.zh.nav
        : siteConfig.navigation;

  const homeHref =
    activeLang === "ms" ? "/ms/" : activeLang === "zh" ? "/zh/" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href={homeHref}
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
          {navItems.map((item) => {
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

        {/* Minimal Right Actions: Subtle EN/BM/中文 Switch + Single Store CTA */}
        <div className="flex items-center gap-3">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="whitespace-nowrap text-sm font-semibold text-[#0B3B75] transition-colors hover:text-[#111418]"
              aria-label={`Open parts enquiry list (${items.length} items)`}
            >
              List ({items.length})
            </button>
          )}

          <div
            aria-label="Language switcher"
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#525D6B]"
          >
            <Link
              href={enHref}
              className={`px-1 py-0.5 transition-colors ${
                activeLang === "en" ? "text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4" : "hover:text-[#111418]"
              }`}
            >
              EN
            </Link>
            <span className="text-[#CBD2DC]">·</span>
            <Link
              href={msHref}
              className={`px-1 py-0.5 transition-colors ${
                activeLang === "ms" ? "text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4" : "hover:text-[#111418]"
              }`}
            >
              BM
            </Link>
            <span className="text-[#CBD2DC]">·</span>
            <Link
              href={zhHref}
              className={`px-1 py-0.5 transition-colors ${
                activeLang === "zh" ? "text-[#0B3B75] underline decoration-[#E0B422] decoration-2 underline-offset-4" : "hover:text-[#111418]"
              }`}
            >
              中文
            </Link>
          </div>

          <a
            href={siteConfig.webstore.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded bg-[#0B3B75] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#111418]"
          >
            <span>Online Store</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E0B422]" aria-hidden="true" />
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
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#111418] hover:text-[#0B3B75]"
              >
                {item.label}
              </Link>
            ))}

            <div className="flex items-center gap-4 border-t border-[#E2E6EC] py-3 text-sm font-semibold text-[#525D6B]">
              <Link
                href={enHref}
                onClick={() => setMobileOpen(false)}
                className={activeLang === "en" ? "text-[#0B3B75] underline" : ""}
              >
                English
              </Link>
              <Link
                href={msHref}
                onClick={() => setMobileOpen(false)}
                className={activeLang === "ms" ? "text-[#0B3B75] underline" : ""}
              >
                Bahasa Malaysia
              </Link>
              <Link
                href={zhHref}
                onClick={() => setMobileOpen(false)}
                className={activeLang === "zh" ? "text-[#0B3B75] underline" : ""}
              >
                中文
              </Link>
            </div>

            <div className="pt-1">
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded bg-[#0B3B75] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                <span>Online Store</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E0B422]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
