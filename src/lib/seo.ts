import type { Metadata } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL, siteConfig } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  imagePath?: string;
  locale?: "en_MY" | "ms_MY" | "zh_MY";
  hreflangBase?: "" | "spare-parts" | "used-mini-excavators";
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  absoluteTitle = false,
  imagePath = "/images/tsl/hero-komatsu-mini.webp",
  locale = "en_MY",
  hreflangBase,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const shouldNoIndex = IS_PREVIEW_NOINDEX || noIndex;
  const ogImageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;

  const suffix = hreflangBase ? `${hreflangBase}/` : "";
  const languages =
    hreflangBase !== undefined
      ? {
          "en-MY": `${SITE_URL}/${suffix}`,
          "ms-MY": `${SITE_URL}/ms/${suffix}`,
          "zh-Hans-MY": `${SITE_URL}/zh/${suffix}`,
          "x-default": `${SITE_URL}/${suffix}`,
        }
      : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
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
      locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1600,
          height: 1000,
          alt: `${siteConfig.shortName} — Mini Excavator Spare Parts & Machinery Malaysia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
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
    image: `${SITE_URL}/images/tsl/hero-komatsu-mini.webp`,
    priceRange: "$$",
    description:
      "Batu Caves, Selangor machinery yard supplying used original mini excavator spare parts alongside new replacement parts, used and reconditioned mini excavators, workshop repairs, and rental across Malaysia.",
    telephone: siteConfig.contacts.office.phoneDisplay,
    email: siteConfig.contacts.office.email,
    sameAs: [siteConfig.webstore.storeUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: "Batu Caves",
      addressRegion: "Selangor",
      postalCode: "68100",
      addressCountry: "MY",
    },
    areaServed: [
      { "@type": "State", name: "Selangor" },
      { "@type": "City", name: "Kuala Lumpur" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "State", name: "Sabah" },
      { "@type": "State", name: "Sarawak" },
    ],
    knowsAbout: [
      "Used Mini Excavator Spare Parts",
      "Mini Excavator Hydraulic Pumps",
      "Used Final Drives and Travel Motors",
      "Mini Excavator Diesel Engines",
      "Mini Excavator Rubber Tracks and Undercarriage",
      "Used and Reconditioned Mini Excavators",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Spare Parts Enquiries",
        name: siteConfig.contacts.parts.contactName,
        telephone: siteConfig.contacts.parts.phoneDisplay,
        availableLanguage: ["English", "Malay", "Chinese"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Mini Excavator Sales",
        name: siteConfig.contacts.machines.contactName,
        telephone: siteConfig.contacts.machines.phoneDisplay,
        availableLanguage: ["English", "Malay", "Chinese"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Servicing, Repairs & Rental",
        telephone: siteConfig.contacts.office.phoneDisplay,
        email: siteConfig.contacts.office.email,
        availableLanguage: ["English", "Malay", "Chinese"],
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
