"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackAnalyticsEvent } from "@/lib/analytics";

function classifyRecipient(href: string): string {
  if (href.includes("60163371616")) return "ah_ming_parts";
  if (href.includes("60162161988")) return "miss_tan_machines";
  if (href.includes("60361886998") || href.includes("kansai1966")) return "tsl_office";
  return "general";
}

export function AnalyticsScripts() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = (anchor.getAttribute("href") || "").trim();
      if (!href) return;

      const lower = href.toLowerCase();
      const pagePath = window.location.pathname;
      const linkText = (anchor.textContent || "").trim().slice(0, 80);

      if (lower.includes("wa.me/") || lower.includes("api.whatsapp.com")) {
        trackAnalyticsEvent("whatsapp_click", {
          recipient: classifyRecipient(lower),
          link_text: linkText || "whatsapp",
          page_path: pagePath,
        });
      } else if (lower.startsWith("tel:")) {
        trackAnalyticsEvent("phone_click", {
          recipient: classifyRecipient(lower),
          link_text: linkText || "call",
          page_path: pagePath,
        });
      } else if (lower.startsWith("mailto:")) {
        trackAnalyticsEvent("email_click", {
          recipient: classifyRecipient(lower),
          page_path: pagePath,
        });
      } else if (lower.includes("store.tslparts.com")) {
        trackAnalyticsEvent("store_click", {
          link_text: linkText || "webstore",
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true,
            linker: { domains: ['tslparts.com', 'store.tslparts.com'] }
          });
        `}
      </Script>
    </>
  );
}
