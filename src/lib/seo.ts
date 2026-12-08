import type { Metadata } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL, siteConfig } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const shouldNoIndex = IS_PREVIEW_NOINDEX || noIndex;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.shortName,
      locale: "en_MY",
      type: "website",
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}${siteConfig.logoFullPath}`,
    description:
      "Mini excavator specialists in Batu Caves, Selangor supplying used and replacement spare parts, used and reconditioned mini excavators, servicing, repairs and rental.",
    telephone: siteConfig.contacts.office.phoneDisplay,
    email: siteConfig.contacts.office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: "Batu Caves",
      addressRegion: "Selangor",
      postalCode: "68100",
      addressCountry: "MY",
    },
    areaServed: {
      "@type": "Country",
      name: "Malaysia",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Parts Enquiries",
        name: siteConfig.contacts.parts.contactName,
        telephone: siteConfig.contacts.parts.phoneDisplay,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Machine Sales",
        name: siteConfig.contacts.machines.contactName,
        telephone: siteConfig.contacts.machines.phoneDisplay,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Servicing, Repairs & Rental",
        telephone: siteConfig.contacts.office.phoneDisplay,
        email: siteConfig.contacts.office.email,
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
