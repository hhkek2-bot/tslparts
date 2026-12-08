import type { IllustrationKey } from "./media";

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface PartCategory {
  slug: string;
  name: string;
  shortName: string;
  illustration: IllustrationKey;
  summary: string;
  aiAnswerBlock: string;
  commonComponents: string[];
  identificationChecklist: string[];
  supportedMachines: string[];
  searchKeywords: string[];
  faqs: CategoryFaq[];
}

export const partCategories: PartCategory[] = [
  {
    slug: "hydraulic-pumps",
    name: "Hydraulic Pumps & Control Valves",
    shortName: "Hydraulic Pumps",
    illustration: "hydraulic-pumps",
    summary:
      "Used, reconditioned, and replacement main hydraulic pumps, gear pumps, pilot pumps, and control valve assemblies for mini excavators.",
    aiAnswerBlock:
      "TSL Parts & Machinery supplies used, reconditioned, and replacement hydraulic pumps for mini excavators from Batu Caves, Selangor. To verify fitment across different machine series, buyers should provide the pump nameplate code, spline tooth count, mounting bolt pattern, and machine serial number when enquiring.",
    commonComponents: [
      "Main piston hydraulic pumps",
      "Tandem and triple gear pumps",
      "Pilot pumps and relief valves",
      "Main control valve blocks",
      "Swivel / centre joint assemblies",
      "Swing motors and gearboxes",
    ],
    identificationChecklist: [
      "Clear photo of the hydraulic pump metal nameplate or stamped code",
      "Drive shaft spline count and shaft diameter",
      "Mounting flange bolt spacing and port thread positions",
      "Machine make, model, and chassis serial number",
    ],
    supportedMachines: [
      "Mini Excavators",
      "Mid-size Excavators",
      "Forklifts (gear pumps & valves where applicable)",
    ],
    searchKeywords: [
      "hydraulic pump",
      "main pump",
      "piston pump",
      "gear pump",
      "pilot pump",
      "control valve",
      "swing motor",
      "swivel joint",
    ],
    faqs: [
      {
        question: "What photos do I need to check mini excavator hydraulic pump compatibility?",
        answer:
          "Send Ah Ming a clear photo of the pump nameplate, the machine model plate, and a photo showing the suction and delivery port layout. If the nameplate is missing, count the input shaft splines and measure the mounting flange bolt centre-to-centre distance.",
      },
      {
        question: "Are used hydraulic pumps tested or sold as inspected?",
        answer:
          "Condition, inspection details, and any applicable warranty vary by specific unit. Always confirm the inspection notes and terms for the exact pump in your quotation before purchase.",
      },
    ],
  },
  {
    slug: "final-drives-travel-motors",
    name: "Final Drives & Travel Motors",
    shortName: "Final Drives",
    illustration: "final-drives-travel-motors",
    summary:
      "Complete final drive travel motors, planetary reduction gearboxes, track motor heads, and drive sprockets for mini excavators.",
    aiAnswerBlock:
      "Final drive and travel motor replacements for mini excavators require matching frame bolt counts, sprocket mounting patterns, and hydraulic hose port configurations. TSL Parts & Machinery checks used and replacement final drive compatibility using your old unit dimensions and machine model before confirming availability and pricing.",
    commonComponents: [
      "Complete final drive with travel motor",
      "Planetary reduction gearboxes",
      "Travel motor hydraulic heads",
      "Drive sprockets and hub carriers",
      "Floating seals and planetary gears",
    ],
    identificationChecklist: [
      "Number of track-frame mounting bolts and pitch circle diameter (PCD)",
      "Number of sprocket mounting bolts and inner hub diameter",
      "Number of hydraulic hose ports on the rear cover (e.g., 2-port vs 4-port two-speed)",
      "Stamped tag or casting number on the travel motor housing",
    ],
    supportedMachines: ["Mini Excavators", "Compact Tracked Machinery"],
    searchKeywords: [
      "final drive",
      "travel motor",
      "track motor",
      "planetary gear",
      "sprocket hub",
      "reduction gearbox",
    ],
    faqs: [
      {
        question: "Can two mini excavators of the same model use different final drives?",
        answer:
          "Yes. Manufacturers sometimes change final drive suppliers or bolt patterns between early and late serial numbers. Measuring the frame bolt count, sprocket bolt count, and rear port count avoids ordering the wrong assembly.",
      },
      {
        question: "Can I buy just the travel motor or planetary gearbox separately?",
        answer:
          "Depending on current stock and unit condition, complete assemblies or separate sections may be available. Confirm current stock with Ah Ming via WhatsApp.",
      },
    ],
  },
  {
    slug: "engines-engine-parts",
    name: "Engines & Engine Parts",
    shortName: "Engines & Parts",
    illustration: "engines-engine-parts",
    summary:
      "Used and replacement compact diesel engines, cylinder heads, fuel injection pumps, radiators, and engine overhaul components.",
    aiAnswerBlock:
      "TSL Parts & Machinery handles enquiries for compact diesel engines and engine components used in mini excavators, dumpers, tractors, and forklifts. Confirming the exact engine model code stamped on the valve cover or block—not just the excavator badge—is essential because different engine versions share similar chassis.",
    commonComponents: [
      "Complete used diesel engine assemblies",
      "Cylinder heads and engine blocks",
      "Fuel injection pumps and injectors",
      "Radiators, water pumps and oil coolers",
      "Flywheel housings and couplings",
    ],
    identificationChecklist: [
      "Engine family and model code stamped on the block or rocker cover",
      "Number of cylinders and aspiration type (naturally aspirated vs turbo)",
      "Flywheel housing and hydraulic pump coupling bolt pattern",
      "Radiator core dimensions and hose outlet orientation",
    ],
    supportedMachines: ["Mini Excavators", "Other Excavators", "Dumpers", "Tractors", "Forklifts"],
    searchKeywords: [
      "engine",
      "diesel engine",
      "cylinder head",
      "radiator",
      "injection pump",
      "water pump",
    ],
    faqs: [
      {
        question: "Why do I need the engine code when searching for mini excavator engine parts?",
        answer:
          "The same mini excavator model can be fitted with different engine sub-variants depending on year and market specification. A photo of the engine serial plate allows accurate verification.",
      },
    ],
  },
  {
    slug: "undercarriage-tracks",
    name: "Undercarriage, Rollers & Tracks",
    shortName: "Undercarriage & Tracks",
    illustration: "undercarriage-tracks",
    summary:
      "Rubber tracks, steel track chains and shoes, rubber-pad shoes, bottom rollers, carrier rollers, front idlers, and track adjusters.",
    aiAnswerBlock:
      "Mini excavator undercarriage wear parts—including rubber tracks, steel track shoes, bottom rollers, idlers, and sprockets—are matched by track width, pitch, and link count as well as roller mounting dimensions. TSL Parts & Machinery assists Malaysian contractors and workshops in checking undercarriage fitment and quoting delivery nationwide.",
    commonComponents: [
      "Rubber tracks and steel track groups",
      "Rubber-pad track shoes and track chains",
      "Bottom / track rollers and carrier rollers",
      "Front idler wheels and yoke assemblies",
      "Track adjuster cylinders and recoil springs",
    ],
    identificationChecklist: [
      "Track size markings stamped inside the rubber track (width x pitch x links, e.g. 300x52.5x84)",
      "Roller mounting type (single-flange vs double-flange, collar width, shaft or bolt hole)",
      "Sprocket tooth count and centre bore diameter",
      "Machine weight class and model number",
    ],
    supportedMachines: ["Mini Excavators", "Other Excavators", "Crawler Dumpers & Dozers"],
    searchKeywords: [
      "undercarriage",
      "rubber track",
      "steel track",
      "track shoe",
      "track roller",
      "bottom roller",
      "carrier roller",
      "idler",
      "sprocket",
      "track adjuster",
    ],
    faqs: [
      {
        question: "How do I measure a mini excavator rubber track if the stamp is worn off?",
        answer:
          "Measure the track width in millimetres, measure the centre-to-centre distance between two adjacent metal links (pitch), and count the total number of metal lugs around the full loop. Send those three numbers with a photo to Ah Ming.",
      },
    ],
  },
  {
    slug: "cylinders-seal-kits",
    name: "Cylinders & Seal Kits",
    shortName: "Cylinders & Seals",
    illustration: "cylinders-seal-kits",
    summary:
      "Boom, arm, bucket, dozer blade, and swing hydraulic cylinders, chrome piston rods, cylinder barrels, and seal kits.",
    aiAnswerBlock:
      "Replacement hydraulic cylinders and seal kits for mini excavators depend on piston rod diameter, cylinder bore inner diameter, closed pin-to-pin length, and pin bore size. TSL Parts & Machinery verifies used cylinder assemblies and seal dimensions to minimise machine downtime for contractors and repair workshops.",
    commonComponents: [
      "Boom, arm (dipper) and bucket cylinders",
      "Dozer blade and boom-swing cylinders",
      "Hydraulic cylinder seal kits",
      "Chrome piston rods and cylinder barrels",
      "Swivel / centre joint seal kits",
    ],
    identificationChecklist: [
      "Which cylinder function is needed (boom, arm, bucket, blade, or swing)",
      "Piston rod outer diameter and barrel outer/inner diameter",
      "Pin-to-pin closed length and pin bore diameter",
      "Photos of cylinder end-caps and port positions",
    ],
    supportedMachines: ["Mini Excavators", "Other Excavators", "Forklifts", "Dumpers"],
    searchKeywords: [
      "cylinder",
      "boom cylinder",
      "arm cylinder",
      "bucket cylinder",
      "seal kit",
      "piston rod",
      "dozer cylinder",
      "swing cylinder",
    ],
    faqs: [
      {
        question: "Should I measure the outer barrel or inner bore for a cylinder seal kit?",
        answer:
          "Seal kits match the internal barrel bore and piston rod diameter. Measuring the rod diameter and bringing or photographing the old seals alongside a ruler helps confirm the right kit.",
      },
    ],
  },
  {
    slug: "buckets-pins-attachments",
    name: "Buckets, Pins & Attachments",
    shortName: "Buckets & Pins",
    illustration: "buckets-pins-attachments",
    summary:
      "Digging buckets, trenching buckets, quick couplers, bucket teeth, hardened pins, bushings, and selected compact attachments.",
    aiAnswerBlock:
      "To fit a bucket, quick coupler, or breaker bracket onto a mini excavator, three measurements matter most: pin diameter, dipper ear-to-ear width, and pin-to-pin centre distance. TSL Parts & Machinery checks used and replacement buckets, pins, and attachments against your machine measurements before quoting.",
    commonComponents: [
      "Standard GP digging buckets and narrow trenching buckets",
      "Tilting / mud clean-up buckets",
      "Mechanical and hydraulic quick hitches",
      "Hardened bucket pins, shims and bushings",
      "Bucket teeth, adaptors and side cutters",
    ],
    identificationChecklist: [
      "Pin diameter (mm) at the dipper stick and link",
      "Internal ear width (gap between bucket mounting ears)",
      "Pin-to-pin centre distance",
      "Desired bucket width or attachment type",
    ],
    supportedMachines: ["Mini Excavators", "Other Excavators", "Tractors"],
    searchKeywords: [
      "bucket",
      "trench bucket",
      "pins",
      "bushings",
      "quick coupler",
      "quick hitch",
      "bucket teeth",
      "attachment",
      "breaker bracket",
    ],
    faqs: [
      {
        question: "Why do I need three measurements for a mini excavator bucket?",
        answer:
          "Different mini excavator brands—and even different model years—use different pin diameters, dipper widths, and pin centres. Measuring all three ensures the bucket fits without costly welding or line-boring.",
      },
    ],
  },
  {
    slug: "booms-arms-structural",
    name: "Booms, Arms, Cabs & Frame Parts",
    shortName: "Booms, Arms & Cabs",
    illustration: "booms-arms-structural",
    summary:
      "Used mini excavator main booms, dipper arms, swing brackets, dozer blades, operator canopies/cabins, and engine bonnets.",
    aiAnswerBlock:
      "Structural mini excavator components—such as replacement booms, dipper arms, kingpost swing brackets, dozer blades, and operator cabs—require checking pin boss dimensions, boom-foot width, and hydraulic pipe routing. TSL Parts & Machinery holds dismantled structural assemblies in Batu Caves for inspection and quotation.",
    commonComponents: [
      "Main booms and offset boom sections",
      "Dipper sticks / arms and H-links",
      "Kingpost swing brackets and swivel pins",
      "Dozer blades and cab/canopy frames",
      "Counterweights and engine hoods",
    ],
    identificationChecklist: [
      "Exact machine make, model and serial prefix",
      "Pin diameter and boss width at boom foot and arm joint",
      "Standard vs long-arm or offset-boom configuration",
      "Photos of existing cracked or bent structural section",
    ],
    supportedMachines: ["Mini Excavators", "Other Excavators"],
    searchKeywords: [
      "boom",
      "arm",
      "dipper",
      "swing bracket",
      "kingpost",
      "canopy",
      "cab",
      "dozer blade",
      "bonnet",
      "hood",
    ],
    faqs: [
      {
        question: "Can used mini excavator booms and arms be inspected before transport?",
        answer:
          "Yes. Buyers or their mechanics can inspect pin bosses, weld repairs, and straightness at our Batu Caves yard, or request close-up measurements and photos from Ah Ming before freight.",
      },
    ],
  },
  {
    slug: "electrical-cooling-controls",
    name: "Starters, Alternators & Cab Controls",
    shortName: "Electrical & Controls",
    illustration: "electrical-cooling-controls",
    summary:
      "Used and replacement starter motors, alternators, control levers, joysticks, throttle cables, cooling fans, and solenoid valves.",
    aiAnswerBlock:
      "Electrical and operator-station spares for mini excavators—including starter motors, alternators, pilot joystick valves, and control cables—are matched by voltage (12V vs 24V), mounting flange, pinion tooth count, and plug type. Send Ah Ming a photo of the part label and connector plug to confirm match.",
    commonComponents: [
      "Starter motors (12V / 24V) and alternators",
      "Pilot joystick valves and mechanical control levers",
      "Stop solenoids, sensors and relays",
      "Cooling fans, shrouds and hoses",
      "Throttle cables and seat assemblies",
    ],
    identificationChecklist: [
      "12V or 24V system rating and stamped Denso/Hitachi/Mitsubishi part code",
      "Starter pinion gear tooth count and mounting ear spacing",
      "Connector plug pin count and shape",
      "Engine code or machine model nameplate",
    ],
    supportedMachines: ["Mini Excavators", "Dumpers", "Tractors", "Forklifts"],
    searchKeywords: [
      "starter",
      "alternator",
      "joystick",
      "lever",
      "solenoid",
      "throttle cable",
      "cooling fan",
      "electrical",
    ],
    faqs: [
      {
        question: "How do I match a starter motor or alternator accurately?",
        answer:
          "Photograph the stamped model sticker on the starter or alternator body, count the starter pinion teeth, and show the mounting bolt ears beside a tape measure.",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): PartCategory | undefined {
  return partCategories.find((cat) => cat.slug === slug);
}
