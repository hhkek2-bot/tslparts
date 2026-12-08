/**
 * Central media registry for TSL Parts & Machinery.
 * Uses verified, polished photography from TSL's Batu Caves yard and parts shelves
 * stored under /public/images/tsl/.
 */

export type IllustrationKey =
  | "mini-excavator-hero"
  | "hydraulic-pumps"
  | "final-drives-travel-motors"
  | "engines-engine-parts"
  | "undercarriage-tracks"
  | "cylinders-seal-kits"
  | "buckets-pins-attachments"
  | "booms-arms-structural"
  | "electrical-cooling-controls"
  | "workshop-bay"
  | "machine-inspection";

export interface MediaAsset {
  src: string | null;
  alt: string;
  hasRealPhoto: boolean;
  illustration: IllustrationKey;
  caption: string;
}

export const mediaAssets: Record<string, MediaAsset> = {
  heroExcavator: {
    src: "/images/tsl/hero-komatsu-mini.webp",
    alt: "Komatsu mini excavator with steel tracks, dozer blade and digging bucket at TSL Batu Caves yard",
    hasRealPhoto: true,
    illustration: "mini-excavator-hero",
    caption: "TSL Batu Caves yard — Komatsu mini excavator",
  },
  workshopBay: {
    src: "/images/tsl/workshop-batu-caves.webp",
    alt: "TSL covered workshop bay in Batu Caves with technician servicing parts alongside a mini excavator and track chains",
    hasRealPhoto: true,
    illustration: "workshop-bay",
    caption: "TSL covered workshop bay in Batu Caves, Selangor",
  },
  machinePlaceholder: {
    src: "/images/tsl/machine-yanmar-b22.webp",
    alt: "Yanmar mini excavator side profile showing boom, bucket, tracks and canopy at TSL Batu Caves",
    hasRealPhoto: true,
    illustration: "machine-inspection",
    caption: "Yanmar mini excavator at TSL Batu Caves yard (confirm live availability with Miss Tan)",
  },
  "hydraulic-pumps": {
    src: "/images/tsl/part-hydraulic-pumps.webp",
    alt: "Used mini excavator hydraulic pump assembly with ports and mounting flange at TSL workshop",
    hasRealPhoto: true,
    illustration: "hydraulic-pumps",
    caption: "Hydraulic pump assembly — TSL parts desk",
  },
  "final-drives-travel-motors": {
    src: "/images/tsl/part-final-drives.webp",
    alt: "Used excavator final drives, sprockets, splined travel motors and bottom track rollers at TSL yard",
    hasRealPhoto: true,
    illustration: "final-drives-travel-motors",
    caption: "Final drives, travel motors & track rollers",
  },
  "engines-engine-parts": {
    src: "/images/tsl/part-engines.webp",
    alt: "Used compact diesel engine with fuel injection lines and housing at TSL Batu Caves",
    hasRealPhoto: true,
    illustration: "engines-engine-parts",
    caption: "Compact diesel engine assembly",
  },
  "undercarriage-tracks": {
    src: "/images/tsl/part-undercarriage-tracks.webp",
    alt: "Stacked steel track chains and rubber-pad track shoes for mini excavators at TSL yard",
    hasRealPhoto: true,
    illustration: "undercarriage-tracks",
    caption: "Steel track chains & rubber-pad track shoes",
  },
  "cylinders-seal-kits": {
    src: "/images/tsl/part-cylinders-seals.webp",
    alt: "Used hydraulic cylinders, chrome piston rods and seals on TSL parts shelf",
    hasRealPhoto: true,
    illustration: "cylinders-seal-kits",
    caption: "Hydraulic cylinders & chrome rods",
  },
  "buckets-pins-attachments": {
    src: "/images/tsl/part-buckets-pins.webp",
    alt: "Close-up of mini excavator digging bucket, hardened pivot pins and bucket linkage",
    hasRealPhoto: true,
    illustration: "buckets-pins-attachments",
    caption: "Buckets, linkage & hardened pins",
  },
  "booms-arms-structural": {
    src: "/images/tsl/part-booms-arms.webp",
    alt: "Used Hitachi, IHI and Komatsu mini excavator booms, dipper arms and structural frames at TSL yard",
    hasRealPhoto: true,
    illustration: "booms-arms-structural",
    caption: "Excavator booms, dipper arms & structural frames",
  },
  "electrical-cooling-controls": {
    src: "/images/tsl/part-electrical-components.webp",
    alt: "Used starter motors, alternators and control components on TSL parts shelf",
    hasRealPhoto: true,
    illustration: "electrical-cooling-controls",
    caption: "Starters, alternators & cab control parts",
  },
};

export const yardGallery = {
  miniExcavators: [
    {
      src: "/images/tsl/hero-komatsu-mini.webp",
      title: "Komatsu Mini Excavator",
      note: "Cab model with steel tracks, blade & digging bucket",
    },
    {
      src: "/images/tsl/machine-yanmar-b22.webp",
      title: "Yanmar Mini Excavator (B-Series)",
      note: "Canopy model with steel tracks & blade",
    },
    {
      src: "/images/tsl/machine-komatsu-pc20.webp",
      title: "Komatsu PC20 Mini Excavator",
      note: "Compact canopy unit with dozer blade",
    },
    {
      src: "/images/tsl/machine-kubota-mini.webp",
      title: "Kubota Mini Excavator",
      note: "Compact utility excavator with rubber/steel track option",
    },
  ],
  partsShelves: [
    {
      src: "/images/tsl/part-hydraulic-valves-rack.webp",
      title: "Hydraulic Pumps & Control Valve Racks",
      note: "Container-shelved pumps, valve banks & hydraulic fittings",
    },
    {
      src: "/images/tsl/part-final-drives.webp",
      title: "Final Drives, Travel Motors & Rollers",
      note: "Complete drive hubs, sprockets & undercarriage rollers",
    },
    {
      src: "/images/tsl/part-rubber-tracks.webp",
      title: "Rubber Tracks Yard Stock",
      note: "Assorted mini excavator rubber track sizes",
    },
    {
      src: "/images/tsl/part-booms-arms.webp",
      title: "Booms, Arms & Structural Assemblies",
      note: "Used Hitachi, IHI, Komatsu & Kubota front-end parts",
    },
  ],
  workshop: [
    {
      src: "/images/tsl/workshop-batu-caves.webp",
      title: "Batu Caves Covered Workshop",
      note: "Component servicing, cylinder & undercarriage repairs",
    },
    {
      src: "/images/tsl/workshop-technician.webp",
      title: "Machine & Controls Inspection",
      note: "Technician testing hydraulic controls in the yard",
    },
    {
      src: "/images/tsl/yard-overview.webp",
      title: "TSL Machinery & Parts Yard",
      note: "Batu 7½, Jalan Ipoh, Batu Caves",
    },
  ],
  otherEquipmentSegregated: [
    {
      src: "/images/tsl/other-crawler-dumper.webp",
      equipmentType: "Tracked Crawler Carrier / Dumper",
      note: "Separate from mini excavators — parts & general support enquiries",
    },
    {
      src: "/images/tsl/other-dozer-d20pg.webp",
      equipmentType: "Crawler Bulldozer (Komatsu D20PG)",
      note: "Earthmoving dozer — undercarriage & engine enquiry support",
    },
    {
      src: "/images/tsl/other-tractor-equipment.webp",
      equipmentType: "Compact Utility Tractor",
      note: "Supporting tractor parts & servicing enquiries",
    },
  ],
} as const;
