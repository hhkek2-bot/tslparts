export interface ContactChannel {
  id: "parts" | "machines" | "office";
  label: string;
  role: string;
  contactName: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber?: string;
  whatsappBaseUrl?: string;
  email?: string;
  emailHref?: string;
  notes: string;
}

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tslparts.com").trim();
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const IS_PREVIEW_NOINDEX = process.env.NEXT_PUBLIC_PREVIEW_NOINDEX === "true";
export const SHOW_SAMPLE_DATA = process.env.NEXT_PUBLIC_SHOW_SAMPLE_DATA === "true";

const fullAddress =
  "Lot 6015-1488-1C, Batu 7½, Jalan Ipoh, 68100 Batu Caves, Selangor, Malaysia";

export const siteConfig = {
  legalName: "TSL Parts & Machinery (M) Sdn Bhd",
  shortName: "TSL Parts & Machinery",
  wordmark: "TSL",
  logoPath: "/images/tsl/tsl-logo-sm.webp",
  logoFullPath: "/images/tsl/tsl-logo.png",
  tagline: "Mini Excavator Specialists in Malaysia",
  locationShort: "Batu Caves, Selangor",
  country: "Malaysia",
  aboutSummary:
    "TSL Parts & Machinery supplies mini excavators, mini dumpers, and machinery spare parts—serving contractors, equipment rental companies, workshops, traders, and industrial operators across Malaysia.",
  social: {
    facebookLabel: "@Tsl Parts & Machinery Sdn Bnd",
  },
  webstore: {
    storeUrl: "https://store.tslparts.com/",
    storeLabel: "Webstore",
    aiAgentId: "6a4707e984cff052a78cf8f2",
    aiAgentName: "TSL Equipment & Parts Assistant",
    aiAgentUrl: "https://store.tslparts.com/ai?agent=6a4707e984cff052a78cf8f2",
    aiAgentEmbedUrl:
      "https://store.tslparts.com/ai/embed?agent=6a4707e984cff052a78cf8f2&embed=1",
    aiAgentLabel: "TSL Equipment & Parts AI Assistant",
  },
  address: {
    line1: "Lot 6015-1488-1C, Batu 7½, Jalan Ipoh",
    postcodeCityState: "68100 Batu Caves, Selangor",
    country: "Malaysia",
    full: fullAddress,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `TSL Parts & Machinery ${fullAddress}`
    )}`,
  },
  contacts: {
    parts: {
      id: "parts",
      label: "Spare Parts Enquiries",
      role: "Used, reconditioned & replacement parts",
      contactName: "Ah Ming",
      phoneDisplay: "+60 16-337 1616",
      phoneHref: "tel:+60163371616",
      whatsappNumber: "60163371616",
      whatsappBaseUrl: "https://wa.me/60163371616",
      notes: "Send part name, part number, machine model, or clear photos of the part and model plate.",
    } satisfies ContactChannel,
    machines: {
      id: "machines",
      label: "Mini Excavator Sales",
      role: "Used & reconditioned machine sales and inspections",
      contactName: "Miss Tan",
      phoneDisplay: "+60 16-216 1988",
      phoneHref: "tel:+60162161988",
      whatsappNumber: "60162161988",
      whatsappBaseUrl: "https://wa.me/60162161988",
      notes: "Enquire about available machines, arrange a yard inspection in Batu Caves, or request a delivery quote.",
    } satisfies ContactChannel,
    office: {
      id: "office",
      label: "Servicing, Repairs & Rental",
      role: "Workshop repairs, on-site checks & rental enquiries",
      contactName: "TSL Office",
      phoneDisplay: "+60 3-6188 6998",
      phoneHref: "tel:+60361886998",
      email: "kansai1966@hotmail.com",
      emailHref: "mailto:kansai1966@hotmail.com",
      notes: "For servicing, repairs, rental availability, and general office enquiries.",
    } satisfies ContactChannel,
  },
  coverageStatements: {
    partsEnquiryHeadline: "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    partsDelivery: {
      title: "1. Parts Delivery Enquiries",
      summary:
        "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
      detail:
        "Share the item details and your delivery town or postcode. Freight, courier, and packing options are confirmed directly in your quotation before dispatch.",
    },
    machineTransport: {
      title: "2. Machine Transport",
      summary: "Low-loader and carrier transport arranged by quotation.",
      detail:
        "Transport arrangements and delivery charges for used or reconditioned mini excavators depend on machine weight, dimensions, and unloading site.",
    },
    repairsCoverage: {
      title: "3. Workshop & On-Site Repairs",
      summary: "Based in Batu Caves, Selangor; on-site checks subject to confirmation.",
      detail:
        "Tell us your machine model, fault description, and site location so our office can confirm whether workshop assessment or on-site attendance is suitable.",
    },
    rentalMobilisation: {
      title: "4. Rental Mobilisation",
      summary: "Confirmed by machine class, site location, and rental dates.",
      detail:
        "Rental availability, transport to site, and return logistics are quoted per enquiry based on job requirements and location.",
    },
  },
  supportedMachinery: {
    primary: "Mini Excavators",
    secondary: ["Other Excavators", "Dumpers", "Tractors", "Forklifts"],
  },
  navigation: [
    { label: "Spare Parts", href: "/spare-parts/" },
    { label: "Mini Excavators", href: "/used-mini-excavators/" },
    { label: "Repairs", href: "/mini-excavator-repair/" },
    { label: "Rental", href: "/mini-excavator-rental/" },
    { label: "Guides & Blog", href: "/blog/" },
    { label: "Contact", href: "/contact/" },
  ],
  footerLinks: {
    catalog: [
      { label: "All Spare Parts", href: "/spare-parts/" },
      { label: "Excavator Parts Categories", href: "/excavator-parts-categories/" },
      { label: "Send Part Photo (WhatsApp)", href: "/find-my-part/" },
      { label: "Mini Excavators for Sale", href: "/used-mini-excavators/" },
      { label: "Servicing & Repairs", href: "/mini-excavator-repair/" },
      { label: "Mini Excavator Rental", href: "/mini-excavator-rental/" },
    ],
    support: [
      { label: "Practical Guides & Blog", href: "/blog/" },
      { label: "Delivery & Coverage", href: "/delivery/" },
      { label: "Warranty & Returns", href: "/warranty-returns/" },
      { label: "About TSL", href: "/about/" },
      { label: "Contact & Location", href: "/contact/" },
    ],
    legal: [
      { label: "Privacy Policy (Draft)", href: "/privacy/" },
      { label: "Terms of Enquiry (Draft)", href: "/terms/" },
    ],
  },
  languages: {
    active: "en",
    planned: ["Bahasa Malaysia", "中文"],
  },
} as const;
