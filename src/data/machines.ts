import { SHOW_SAMPLE_DATA } from "./site";
import type { ItemAvailability } from "./parts";

export type MachineCondition = "used" | "reconditioned" | "unspecified";

export interface MachineImage {
  src: string;
  alt: string;
}

export interface MachineRecord {
  stockId: string;
  slug: string;
  title: string;
  make: string;
  model: string;
  tonnageClass: string;
  condition: MachineCondition;
  manufactureYear: number | null;
  importYear: number | null;
  reconditionYear: number | null;
  meterHours: number | null;
  meterHoursNote: string;
  specifications: Array<{ label: string; value: string }>;
  attachmentsIncluded: string[];
  images: MachineImage[];
  videoUrl: string | null;
  inspectionSummary: string | null;
  reconditioningWork: string | null;
  knownDefects: string | null;
  availability: ItemAvailability;
  priceMYR: number | null;
  warrantyNote: string;
  transportNote: string;
  updatedAt: string;
  isSample: boolean;
}

/**
 * Verified live machines for sale synced from TSL Parts & Machinery's store listings.
 */
export const verifiedMachines: MachineRecord[] = [
  {
    stockId: "TE-0626-318007",
    slug: "2021-komatsu-pc20-7-mini-excavator",
    title: "2021 Komatsu PC20-7 Mini Excavator (3 Ton)",
    make: "Komatsu",
    model: "PC20-7",
    tonnageClass: "3 Ton Class",
    condition: "used",
    manufactureYear: 2021,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Confirm recorded hour-meter reading during yard inspection in Batu Caves.",
    specifications: [
      { label: "Operating Weight", value: "3 Ton" },
      { label: "Engine", value: "Komatsu 3D82 (1,339 cc)" },
      { label: "Max Reach", value: "4.79 m" },
      { label: "Max Digging Depth", value: "4.75 m" },
      { label: "Cabin", value: "Canopy / No Aircon Cabin" },
    ],
    attachmentsIncluded: ["Standard digging bucket", "Dozer blade"],
    images: [
      {
        src: "/images/tsl/live/machine-komatsu-pc20-7.webp",
        alt: "2021 Komatsu PC20-7 3-ton mini excavator at TSL Batu Caves yard",
      },
    ],
    videoUrl: null,
    inspectionSummary:
      "Imported Japan unit inspected at TSL Batu Caves yard; yard test and visual inspection welcomed.",
    reconditioningWork:
      "Listed as reconditioned imported Japan unit—confirm exact servicing and component work with Miss Tan.",
    knownDefects: null,
    availability: "available",
    priceMYR: 46200,
    warrantyNote: "Confirm applicable warranty and after-sales terms with Miss Tan on quotation.",
    transportNote: "Low-loader transport quoted separately based on delivery destination.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0626-318004",
    slug: "2018-mitsubishi-mm30cr-mini-excavator",
    title: "2018 Mitsubishi MM30CR Mini Excavator (3.5 Ton)",
    make: "Mitsubishi",
    model: "MM30CR",
    tonnageClass: "3.5 Ton Class",
    condition: "used",
    manufactureYear: 2018,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Confirm recorded hour-meter reading during yard inspection in Batu Caves.",
    specifications: [
      { label: "Operating Weight", value: "3.5 Ton" },
      { label: "Engine", value: "Mitsubishi S3L (3-cylinder diesel)" },
      { label: "Max Reach", value: "2.8 m" },
      { label: "Max Digging Depth", value: "2.75 m" },
      { label: "Cabin", value: "Canopy / No Aircon Cabin" },
    ],
    attachmentsIncluded: ["Digging bucket", "Dozer blade"],
    images: [
      {
        src: "/images/tsl/live/machine-mitsubishi-mm30cr.webp",
        alt: "2018 Mitsubishi MM30CR 3.5-ton mini excavator at TSL Batu Caves yard",
      },
    ],
    videoUrl: null,
    inspectionSummary:
      "Imported Japan unit inspected at TSL Batu Caves yard; yard inspection welcomed.",
    reconditioningWork:
      "Listed as reconditioned imported Japan unit—confirm exact servicing scope with Miss Tan.",
    knownDefects: null,
    availability: "available",
    priceMYR: 46200,
    warrantyNote: "Confirm applicable warranty and after-sales terms with Miss Tan on quotation.",
    transportNote: "Low-loader transport quoted separately based on delivery destination.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0626-318005",
    slug: "2019-hitachi-uh30-mini-excavator",
    title: "2019 Hitachi UH30 Mini Excavator (3 Ton)",
    make: "Hitachi",
    model: "UH30",
    tonnageClass: "3 Ton Class",
    condition: "used",
    manufactureYear: 2019,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Confirm recorded hour-meter reading during yard inspection in Batu Caves.",
    specifications: [
      { label: "Operating Weight", value: "3 Ton" },
      { label: "Engine", value: "ISUZU 3AE1 (3-cylinder diesel)" },
      { label: "Max Reach", value: "4.7 m" },
      { label: "Max Digging Depth", value: "2.8 m" },
      { label: "Cabin", value: "Open Canopy (Without Cabin)" },
    ],
    attachmentsIncluded: ["Digging bucket"],
    images: [
      {
        src: "/images/tsl/live/machine-hitachi-uh30.webp",
        alt: "2019 Hitachi UH30 3-ton mini excavator at TSL Batu Caves yard",
      },
    ],
    videoUrl: null,
    inspectionSummary:
      "Imported Japan unit inspected at TSL Batu Caves yard; yard inspection welcomed.",
    reconditioningWork:
      "Listed as reconditioned imported Japan unit—confirm exact servicing scope with Miss Tan.",
    knownDefects: null,
    availability: "available",
    priceMYR: 34000,
    warrantyNote: "Confirm applicable warranty and after-sales terms with Miss Tan on quotation.",
    transportNote: "Low-loader transport quoted separately based on delivery destination.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0626-318003",
    slug: "2015-komatsu-pc20-3-mini-excavator",
    title: "2015 Komatsu PC20-3 Mini Excavator (3 Ton)",
    make: "Komatsu",
    model: "PC20-3",
    tonnageClass: "3 Ton Class",
    condition: "used",
    manufactureYear: 2015,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Confirm recorded hour-meter reading during yard inspection in Batu Caves.",
    specifications: [
      { label: "Operating Weight", value: "3 Ton" },
      { label: "Engine", value: "Komatsu 3D84 (1,330 cc)" },
      { label: "Max Reach", value: "4.35 m" },
      { label: "Max Digging Depth", value: "2.46 m" },
      { label: "Cabin", value: "Canopy / No Aircon Cabin" },
    ],
    attachmentsIncluded: ["Digging bucket", "Dozer blade"],
    images: [
      {
        src: "/images/tsl/live/machine-komatsu-pc20-3.webp",
        alt: "2015 Komatsu PC20-3 3-ton mini excavator at TSL Batu Caves yard",
      },
    ],
    videoUrl: null,
    inspectionSummary:
      "Imported Japan unit inspected at TSL Batu Caves yard; yard inspection welcomed.",
    reconditioningWork:
      "Listed as reconditioned imported Japan unit—confirm exact servicing scope with Miss Tan.",
    knownDefects: null,
    availability: "available",
    priceMYR: 39000,
    warrantyNote: "Confirm applicable warranty and after-sales terms with Miss Tan on quotation.",
    transportNote: "Low-loader transport quoted separately based on delivery destination.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
  {
    stockId: "TE-0626-318006",
    slug: "2019-kubota-k045-mini-excavator",
    title: "2019 Kubota K045 Mini Excavator (4.5 Ton)",
    make: "Kubota",
    model: "K045",
    tonnageClass: "4.5 Ton Class",
    condition: "used",
    manufactureYear: 2019,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Confirm recorded hour-meter reading during yard inspection in Batu Caves.",
    specifications: [
      { label: "Operating Weight", value: "4.5 Ton" },
      { label: "Engine", value: "Kubota V1902 (4-cylinder diesel)" },
      { label: "Max Reach", value: "5.5 m" },
      { label: "Max Digging Depth", value: "3.3 m" },
      { label: "Cabin", value: "Canopy / No Aircon Cabin" },
    ],
    attachmentsIncluded: ["Digging bucket", "Dozer blade"],
    images: [
      {
        src: "/images/tsl/live/machine-kubota-k045.webp",
        alt: "2019 Kubota K045 4.5-ton mini excavator at TSL Batu Caves yard",
      },
    ],
    videoUrl: null,
    inspectionSummary:
      "Imported Japan unit inspected at TSL Batu Caves yard; yard inspection welcomed.",
    reconditioningWork:
      "Listed as reconditioned imported Japan unit—confirm exact servicing scope with Miss Tan.",
    knownDefects: null,
    availability: "available",
    priceMYR: 59500,
    warrantyNote: "Confirm applicable warranty and after-sales terms with Miss Tan on quotation.",
    transportNote: "Low-loader transport quoted separately based on delivery destination.",
    updatedAt: "2026-12-08",
    isSample: false,
  },
];

const devSampleMachines: MachineRecord[] = [
  {
    stockId: "SAMPLE-MAC-001",
    slug: "sample-3-tonne-mini-excavator",
    title: "[SAMPLE] 3-Tonne Class Used Mini Excavator",
    make: "Sample Make",
    model: "Sample-30",
    tonnageClass: "3-Tonne Class",
    condition: "used",
    manufactureYear: null,
    importYear: null,
    reconditionYear: null,
    meterHours: null,
    meterHoursNote: "Meter reading shown as recorded on hour meter; verify during yard inspection.",
    specifications: [
      { label: "Class", value: "Compact / Mini Excavator (Sample)" },
    ],
    attachmentsIncluded: ["Confirm bucket & piping on inspection"],
    images: [],
    videoUrl: null,
    inspectionSummary: "Development sample record only. No physical machine linked.",
    reconditioningWork: null,
    knownDefects: null,
    availability: "confirmation-required",
    priceMYR: null,
    warrantyNote: "Confirm applicable warranty and inspection terms with Miss Tan.",
    transportNote: "Low-loader transport quoted separately based on delivery site.",
    updatedAt: "2026-12-07",
    isSample: true,
  },
];

export function getPublicMachines(): MachineRecord[] {
  if (SHOW_SAMPLE_DATA) {
    return [...verifiedMachines, ...devSampleMachines];
  }
  return verifiedMachines.filter((item) => !item.isSample);
}

export function getMachineBySlug(slug: string): MachineRecord | undefined {
  return getPublicMachines().find((item) => item.slug === slug);
}

export function formatMachineConditionLabel(condition: MachineCondition): string {
  switch (condition) {
    case "used":
      return "Used";
    case "reconditioned":
      return "Reconditioned";
    default:
      return "Condition Unspecified";
  }
}
