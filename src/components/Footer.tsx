import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E6EC] bg-[#111418] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand, Official Logo & Address */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logoPath}
                alt="TSL Parts & Machinery logo"
                width={40}
                height={42}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {siteConfig.shortName}
                </p>
                <p className="text-xs text-[#94A3B8]">{siteConfig.legalName}</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#CBD2DC]">
              {siteConfig.aboutSummary}
            </p>
            <p className="text-xs leading-relaxed text-[#CBD2DC]">
              {siteConfig.address.full}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href={siteConfig.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#E0B422] hover:underline"
              >
                Google Maps Directions →
              </a>
              <span className="text-[#94A3B8]">
                FB: {siteConfig.social.facebookLabel}
              </span>
            </div>
          </div>

          {/* Catalogue & Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Parts &amp; Machinery
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.catalog.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.webstore.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E2E8F0] transition-colors hover:text-white"
                >
                  Online Webstore →
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.webstore.aiAgentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E0B422] transition-colors hover:underline"
                >
                  {siteConfig.webstore.aiAgentLabel} →
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Coverage &amp; Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#94A3B8]">
              {siteConfig.coverageStatements.partsEnquiryHeadline}
            </p>
          </div>

          {/* Minimal Direct Contacts */}
          <div className="space-y-4 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Direct Contacts
            </h3>
            <div className="space-y-3 text-xs text-[#CBD2DC]">
              <div>
                <p className="font-semibold text-white">
                  Spare Parts · {siteConfig.contacts.parts.contactName}
                </p>
                <p className="mt-0.5 tabular-nums">
                  <a href={siteConfig.contacts.parts.phoneHref} className="hover:text-white">
                    {siteConfig.contacts.parts.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={siteConfig.contacts.parts.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E0B422] hover:underline"
                  >
                    WhatsApp
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">
                  Machine Sales · {siteConfig.contacts.machines.contactName}
                </p>
                <p className="mt-0.5 tabular-nums">
                  <a href={siteConfig.contacts.machines.phoneHref} className="hover:text-white">
                    {siteConfig.contacts.machines.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={siteConfig.contacts.machines.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E0B422] hover:underline"
                  >
                    WhatsApp
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Office (Repairs &amp; Rental)</p>
                <p className="mt-0.5 tabular-nums">
                  <a href={siteConfig.contacts.office.phoneHref} className="hover:text-white">
                    {siteConfig.contacts.office.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a href={siteConfig.contacts.office.emailHref} className="hover:text-white">
                    {siteConfig.contacts.office.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <div aria-label="Language options" className="flex flex-wrap items-center gap-3 text-[#CBD2DC]">
            <Link href="/" className="transition-colors hover:text-[#E0B422]">
              English
            </Link>
            <span className="text-[#525D6B]">·</span>
            <Link href="/ms/" className="transition-colors hover:text-[#E0B422]">
              Bahasa Malaysia
            </Link>
            <span className="text-[#525D6B]">·</span>
            <Link href="/zh/" className="transition-colors hover:text-[#E0B422]">
              中文
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
