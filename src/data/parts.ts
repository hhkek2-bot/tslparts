import { SHOW_SAMPLE_DATA } from "./site";

export type ItemCondition = "used" | "reconditioned" | "new" | "unspecified";
export type ItemProvenance = "genuine-oem" | "aftermarket" | "unverified";
export type ItemAvailability =
  | "available"
  | "reserved"
  | "sold"
  | "sourcing"
  | "confirmation-required";

export interface PartImage {
  src: string;
  alt: string;
}

export interface PartRecord {
  stockId: string;
  slug: string;
  name: string;
  categorySlug: string;
  partNumber: string | null;
  brand: string | null;
  machineType: "Mini Excavator" | "Excavator" | "Dumper" | "Tractor" | "Forklift" | "Multi-Machine";
  compatibleMachines: string[];
  compatibilityCheckNote: string;
  condition: ItemCondition;
  provenance: ItemProvenance;
  images: PartImage[];
  identificationDetails: string;
  inspectionNotes: string | null;
  knownDefects: string | null;
  availability: ItemAvailability;
  priceMYR: number | null;
  priceScope: string | null;
  warrantyNote: string;
  deliveryNote: string;
  updatedAt: string;
  isSample: boolean;
}

/**
 * Verified spare parts inventory synced from TSL Parts & Machinery's active store records.
 */
export const verifiedParts: PartRecord[] = [
  {
    stockId: "TE-0726-318178",
    slug: "hydraulic-motors-for-mini-excavators",
    name: "Hydraulic Motors for Mini Excavators",
    categorySlug: "hydraulic-pumps",
    partNumber: null,
    brand: "Hitachi / Komatsu / Kubota / Yanmar / Mitsubishi",
    machineType: "Mini Excavator",
    compatibleMachines: ["Hitachi", "Komatsu", "Kubota", "Yanmar", "Mitsubishi Mini Excavators"],
    compatibilityCheckNote:
      "Confirm mounting flange bolt pattern, shaft spline count, and hose port layout with Ah Ming before ordering.",
    condition: "new",
    provenance: "unverified",
    images: [
      {
        src: "/images/tsl/live/part-hydraulic-motors.webp",
        alt: "Hydraulic motors and replacement hydraulic components for mini excavators at TSL Batu Caves",
      },
    ],
    identificationDetails:
      "Replacement and used hydraulic motors stocked for mini excavator repair, maintenance, and overhaul projects. Send nameplate photo or port layout to confirm exact match.",
    inspectionNotes: "Listed as ready for delivery; confirm exact unit condition and test details in quotation.",
    knownDefects: null,
    availability: "available",
    priceMYR: null,
    priceScope: "Request a quotation",
    warrantyNote: "Confirm applicable warranty and return terms in your quotation.",
    deliveryNote: "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0726-318177",
    slug: "diesel-engines-for-mini-excavators-isuzu-kubota-komatsu-yanmar-mitsubishi",
    name: "Diesel Engines for Mini Excavators (ISUZU, Kubota, Komatsu, Yanmar & Mitsubishi)",
    categorySlug: "engines-engine-parts",
    partNumber: null,
    brand: "ISUZU / Kubota / Komatsu / Yanmar / Mitsubishi",
    machineType: "Mini Excavator",
    compatibleMachines: [
      "ISUZU (3KR1, 3KC1, 3AB1, C240, 3KB1)",
      "Kubota (V1505, C950, C2403, C1902, C850)",
      "Komatsu (3D75, 3D84, 3DB2)",
      "Yanmar (3TN84, 3TN75)",
      "Mitsubishi (S3L, S4L, K4N, K4M)",
    ],
    compatibilityCheckNote:
      "Always verify the engine model code stamped on your existing engine block or valve cover.",
    condition: "new",
    provenance: "unverified",
    images: [
      {
        src: "/images/tsl/live/part-diesel-engines-1.webp",
        alt: "Diesel engines for mini excavators stocked at TSL Batu Caves",
      },
      {
        src: "/images/tsl/live/part-diesel-engines-2.webp",
        alt: "Additional compact diesel engine assemblies at TSL Parts & Machinery",
      },
    ],
    identificationDetails:
      "Replacement and genuine used compact diesel engine assemblies covering ISUZU, Kubota, Komatsu, Yanmar, and Mitsubishi series. Additional engine models available on request.",
    inspectionNotes: "Confirm specific engine serial, complete vs bare assembly scope, and running checks with Ah Ming.",
    knownDefects: null,
    availability: "available",
    priceMYR: null,
    priceScope: "Request a quotation",
    warrantyNote: "Confirm applicable warranty and return terms in your quotation.",
    deliveryNote: "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0726-318179",
    slug: "mini-excavator-undercarriage-and-drive-parts",
    name: "Mini Excavator Undercarriage & Drive Parts",
    categorySlug: "undercarriage-tracks",
    partNumber: null,
    brand: "Multi-Brand Mini Excavator",
    machineType: "Mini Excavator",
    compatibleMachines: ["Track Rollers", "Bottom & Carrier Rollers", "Sprocket Gears", "Final Drives & Travel Motors"],
    compatibilityCheckNote:
      "Confirm roller flange style, bolt centre spacing, or sprocket tooth count and bore diameter.",
    condition: "new",
    provenance: "unverified",
    images: [
      {
        src: "/images/tsl/live/part-undercarriage.webp",
        alt: "Mini excavator undercarriage parts, track rollers, sprockets and final drives at TSL",
      },
    ],
    identificationDetails:
      "Includes track rollers, bottom rollers, carrier rollers, sprocket gears, final drives, track drive assemblies, main hydraulic pumps, and travel/swing motors (subject to stock).",
    inspectionNotes: "New and used options stocked; confirm specific component condition and dimensions with Ah Ming.",
    knownDefects: null,
    availability: "available",
    priceMYR: null,
    priceScope: "Request a quotation",
    warrantyNote: "Confirm applicable warranty and return terms in your quotation.",
    deliveryNote: "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0726-318176",
    slug: "rubber-tracks-for-mini-excavators-japan-imported",
    name: "Rubber Tracks for Mini Excavators (Various Sizes)",
    categorySlug: "undercarriage-tracks",
    partNumber: null,
    brand: "Japan Imported",
    machineType: "Mini Excavator",
    compatibleMachines: [
      "Kubota",
      "Takeuchi",
      "Yanmar",
      "CAT",
      "Komatsu",
      "Kobelco",
      "Hitachi",
      "SANY",
      "JCB",
      "Volvo",
      "Hyundai",
      "Doosan",
      "Bobcat",
      "Case",
    ],
    compatibilityCheckNote:
      "Provide your machine brand, model, and stamped track size (e.g. 230 x 96 x 33 or 300 x 52.5 x 84).",
    condition: "new",
    provenance: "aftermarket",
    images: [
      {
        src: "/images/tsl/live/part-rubber-track.webp",
        alt: "Japan imported rubber tracks in multiple sizes for mini excavators at TSL",
      },
    ],
    identificationDetails:
      "Steel-reinforced rubber tracks imported from Japan in multiple sizes for compact and mini excavators.",
    inspectionNotes: "Ready for delivery; confirm exact track width, pitch, and link count before dispatch.",
    knownDefects: null,
    availability: "available",
    priceMYR: null,
    priceScope: "Request a quotation",
    warrantyNote: "Confirm applicable warranty and return terms in your quotation.",
    deliveryNote: "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
];

const devSampleParts: PartRecord[] = [
  {
    stockId: "SAMPLE-PART-001",
    slug: "sample-mini-excavator-final-drive-assembly",
    name: "[SAMPLE] Compact Mini Excavator Final Drive Assembly",
    categorySlug: "final-drives-travel-motors",
    partNumber: "CONFIRM-ON-PLATE",
    brand: "Unverified / Sample Record",
    machineType: "Mini Excavator",
    compatibleMachines: ["3–3.5 Tonne Class Mini Excavator (Verify Bolt Pattern)"],
    compatibilityCheckNote:
      "Development sample record only. Do not treat as live stock.",
    condition: "used",
    provenance: "unverified",
    images: [],
    identificationDetails:
      "Sample record demonstrating required fields.",
    inspectionNotes: "Sample record — no physical unit inspected.",
    knownDefects: null,
    availability: "confirmation-required",
    priceMYR: null,
    priceScope: null,
    warrantyNote: "Confirm applicable warranty and return terms in quotation.",
    deliveryNote:
      "Parts enquiries welcome from across Malaysia, including Sabah and Sarawak.",
    updatedAt: "2026-12-07",
    isSample: true,
  },
];

export function getPublicParts(): PartRecord[] {
  if (SHOW_SAMPLE_DATA) {
    return [...verifiedParts, ...devSampleParts];
  }
  return verifiedParts.filter((item) => !item.isSample);
}

export function getPartBySlug(slug: string): PartRecord | undefined {
  return getPublicParts().find((item) => item.slug === slug);
}

export function formatConditionLabel(condition: ItemCondition): string {
  switch (condition) {
    case "used":
      return "Used";
    case "reconditioned":
      return "Reconditioned";
    case "new":
      return "New";
    default:
      return "Condition Unspecified";
  }
}

export function formatProvenanceLabel(provenance: ItemProvenance): string {
  switch (provenance) {
    case "genuine-oem":
      return "Genuine / OEM";
    case "aftermarket":
      return "Aftermarket";
    default:
      return "Provenance Unverified";
  }
}

export function formatAvailabilityLabel(availability: ItemAvailability): string {
  switch (availability) {
    case "available":
      return "Available";
    case "reserved":
      return "Reserved";
    case "sold":
      return "Sold";
    case "sourcing":
      return "Sourcing / Order";
    default:
      return "Confirmation Required";
  }
}
