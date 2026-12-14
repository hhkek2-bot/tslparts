export interface BlogArticle {
  slug: string;
  title: string;
  category: "Spare Parts" | "Mini Excavators" | "Maintenance" | "Delivery";
  publishedAt: string;
  readTime: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  checklist?: string[];
  ctaType: "parts" | "machines" | "office";
  relatedHref: string;
  relatedLabel: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "how-to-measure-mini-excavator-rubber-tracks",
    title: "How to Measure Mini Excavator Rubber Tracks Before Ordering",
    category: "Spare Parts",
    publishedAt: "2026-12-08",
    readTime: "3 min read",
    summary:
      "Measure width, pitch, and link count—or check the size stamped inside your old track—so you order the right rubber track on the first call.",
    coverImage: "/images/tsl/live/part-rubber-track.webp",
    coverAlt: "Mini excavator rubber tracks stocked at TSL Parts & Machinery Batu Caves",
    sections: [
      {
        heading: "1. Check the Stamped Size Inside the Track First",
        paragraphs: [
          "Most mini excavator rubber tracks have three numbers moulded on the inner rubber wall, such as 300 × 52.5 × 84 or 230 × 48 × 66. Wipe mud off the inside edge near the sprocket before reaching for a measuring tape.",
          "If the markings have worn off after years of site work, you can measure all three numbers in five minutes using a standard tape measure.",
        ],
      },
      {
        heading: "2. How to Measure Width, Pitch, and Links",
        paragraphs: [
          "Track sizes follow a standard three-number format: Width (mm) × Pitch (mm) × Number of Links.",
        ],
        bullets: [
          "Width (mm): Measure straight across the outer width of the rubber track from edge to edge.",
          "Pitch (mm): Measure from the centre of one metal guide lug to the centre of the very next lug.",
          "Links: Count every metal guide lug around the complete loop of the track.",
        ],
      },
      {
        heading: "3. Watch Out for Roller Guide Type",
        paragraphs: [
          "Even when width, pitch, and link count match, some compact excavators use narrow-guide or wide-guide inner track cores depending on the bottom rollers and idler flange.",
          "Snap one clear photo of the inside track lugs alongside your machine model and send it to Ah Ming on WhatsApp before confirming dispatch.",
        ],
      },
    ],
    checklist: [
      "Track width in millimetres (e.g. 230 mm, 300 mm, 400 mm)",
      "Pitch in millimetres between lug centres",
      "Total count of inner metal lugs",
      "Photo of the machine model plate (or brand and tonnage)",
    ],
    ctaType: "parts",
    relatedHref: "/parts/rubber-tracks-for-mini-excavators-japan-imported/",
    relatedLabel: "View Rubber Tracks Listing",
  },
  {
    slug: "how-to-send-excavator-part-photos-whatsapp",
    title: "Don't Know the Part Number? 3 Photos That Help Us Match Your Part Fast",
    category: "Spare Parts",
    publishedAt: "2026-12-08",
    readTime: "2 min read",
    summary:
      "When a part number is worn off or missing, sending three simple WhatsApp photos lets our parts counter check bolt patterns, splines, and sizes before quoting.",
    coverImage: "/images/tsl/part-hydraulic-valves-rack.webp",
    coverAlt: "Mini excavator hydraulic pumps and valve shelves at TSL Batu Caves",
    sections: [
      {
        heading: "Why Part Numbers Often Disappear on Site",
        paragraphs: [
          "Paper stickers peel off, cast numbers get painted over, and older imported Japanese mini excavators often have parts swapped during earlier repairs. Guessing a part name over the phone easily leads to wrong bolt holes or shaft splines.",
        ],
      },
      {
        heading: "The 3 Photos to Take on Your Phone",
        paragraphs: [
          "Before you remove or pack the broken part, snap these three clear shots in daylight:",
        ],
        bullets: [
          "Photo 1 — Machine or engine nameplate: Photograph the metal serial plate on the cab frame, boom base, or engine rocker cover.",
          "Photo 2 — Old part beside a measuring tape: Place a ruler or tape measure next to bolt holes, shaft splines, hose ports, or pin diameters.",
          "Photo 3 — Where it sits on the machine: Stand back one step so we can confirm left/right side, hose routing, and mounting orientation.",
        ],
      },
      {
        heading: "Send Straight to WhatsApp",
        paragraphs: [
          "Once you have those three photos, WhatsApp them directly to Ah Ming (+60 16-337 1616) with your town or site postcode. We check yard stock and reply with available options and delivery details.",
        ],
      },
    ],
    ctaType: "parts",
    relatedHref: "/spare-parts/",
    relatedLabel: "Browse Spare Parts Categories",
  },
  {
    slug: "used-vs-reconditioned-mini-excavator-parts-malaysia",
    title: "Used Original vs Reconditioned vs New Parts: What Fits Your Job Best",
    category: "Spare Parts",
    publishedAt: "2026-12-08",
    readTime: "3 min read",
    summary:
      "Understand the practical difference between used original components, reconditioned assemblies, and new replacement parts before approving a workshop quote.",
    coverImage: "/images/tsl/part-final-drives-floor.webp",
    coverAlt: "Used excavator final drives and hydraulic motors stocked at TSL yard",
    sections: [
      {
        heading: "Used Original Parts",
        paragraphs: [
          "Used original parts come from dismantled machines and keep factory casting tolerances, spline profiles, and port threads. They are often the practical pick for older Komatsu, Yanmar, Kubota, Hitachi, or IHI mini excavators where brand-new OEM assemblies are discontinued or have long lead times.",
        ],
      },
      {
        heading: "Reconditioned Components",
        paragraphs: [
          "A reconditioned part has had specific worn sections repaired or replaced—such as resealing a hydraulic cylinder, fitting new bearings, or lapping valve surfaces. Always ask which exact work was done so you know what was serviced rather than assuming a complete rebuild.",
        ],
      },
      {
        heading: "New Replacement / Aftermarket Parts",
        paragraphs: [
          "High-wear service items such as rubber tracks, track rollers, filter kits, bucket teeth, and pins are usually best fitted new so you get full service life from day one.",
        ],
      },
    ],
    ctaType: "parts",
    relatedHref: "/spare-parts/",
    relatedLabel: "Explore All Spare Parts",
  },
  {
    slug: "mini-excavator-final-drive-travel-motor-fault-signs",
    title: "5 Warning Signs of Mini Excavator Final Drive & Travel Motor Trouble",
    category: "Maintenance",
    publishedAt: "2026-12-08",
    readTime: "3 min read",
    summary:
      "Spot gear oil leaks, weak tracking on one side, and planetary wear early before a small seal failure turns into a full travel motor replacement.",
    coverImage: "/images/tsl/live/part-undercarriage.webp",
    coverAlt: "Used mini excavator final drive travel motors with sprockets and hoses",
    sections: [
      {
        heading: "Catch Travel Drive Issues Early",
        paragraphs: [
          "Final drives take heavy shock loads on rocky and muddy Malaysian work sites. Catching a failing floating seal or worn planetary bearing early often saves the main housing.",
        ],
        bullets: [
          "Machine pulls to one side when tracking straight on flat ground.",
          "Dark gear oil weeping from behind the drive sprocket (floating seal leak).",
          "Grinding, clicking, or jerky movement when climbing slopes or turning.",
          "Metallic flakes or sludge when checking the planetary hub drain plug.",
          "One track slows down noticeably once hydraulic oil reaches working temperature.",
        ],
      },
      {
        heading: "Before Ordering a Replacement Travel Motor",
        paragraphs: [
          "Travel motors look similar from the outside but vary in mounting bolt count, sprocket PCD, hose port size, and case-drain fittings. Count the sprocket bolts and frame mounting bolts before calling.",
        ],
      },
    ],
    ctaType: "parts",
    relatedHref: "/spare-parts/final-drives-travel-motors/",
    relatedLabel: "Final Drives & Travel Motors",
  },
  {
    slug: "what-to-check-buying-used-mini-excavator-selangor",
    title: "Yard Inspection Checklist Before Buying a Used Mini Excavator",
    category: "Mini Excavators",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    summary:
      "What contractors and fleet owners should check in person when inspecting a used or reconditioned 2T–5T mini excavator at our Batu Caves yard.",
    coverImage: "/images/tsl/live/machine-komatsu-pc20-7.webp",
    coverAlt: "2021 Komatsu PC20-7 mini excavator at TSL Batu Caves yard",
    sections: [
      {
        heading: "1. Cold Start, Smoke & Engine Plates",
        paragraphs: [
          "Ask to see the engine started from cold. Check for excessive blow-by at the breather, heavy blue or white smoke after warm-up, and inspect the stamped engine model plate so future parts sourcing stays straightforward.",
        ],
      },
      {
        heading: "2. Test Hydraulics When Warm",
        paragraphs: [
          "Run the boom, arm, bucket, swing, and tracks for 10 to 15 minutes so hydraulic oil warms up. Test whether the machine can lift itself smoothly with the boom and blade at low engine idle—weakness only after warming up often points to pump or seal wear.",
        ],
      },
      {
        heading: "3. Check Pins, Slew Ring & Undercarriage",
        paragraphs: [
          "Move the bucket and dipper arm side to side to feel pin play, listen for knocking at the slew ring when swinging under load, and inspect track rollers, sprockets, and track tension.",
          "We welcome buyers and mechanics to inspect units in person at Lot 6015-1488-1C, Batu 7½, Jalan Ipoh, Batu Caves—contact Miss Tan first to confirm live unit availability.",
        ],
      },
    ],
    ctaType: "machines",
    relatedHref: "/used-mini-excavators/",
    relatedLabel: "View Available Mini Excavators",
  },
  {
    slug: "ordering-excavator-spare-parts-sabah-sarawak",
    title: "Ordering Mini Excavator Parts from Sabah & Sarawak: What to Send First",
    category: "Delivery",
    publishedAt: "2026-12-08",
    readTime: "2 min read",
    summary:
      "Save time on East Malaysia parts orders by confirming part fitment, weight/dimensions, and courier or freight options in one WhatsApp message.",
    coverImage: "/images/tsl/part-final-drives-cage.webp",
    coverAlt: "Packed used excavator final drives and parts cage at TSL Batu Caves yard",
    sections: [
      {
        heading: "Prevent Costly Return Freight",
        paragraphs: [
          "When ordering spare parts from Kuching, Sibu, Bintulu, Miri, Kota Kinabalu, Sandakan, or Tawau, confirming exact measurements before packing prevents delays and return shipping.",
        ],
        bullets: [
          "Send the machine brand, model, and serial plate photo first.",
          "Send measurements (shaft splines, bolt count, or track size) for confirmation.",
          "Share your delivery town, postcode, and whether the order is urgent (air courier vs sea cargo).",
        ],
      },
      {
        heading: "Clear Quotation Before Dispatch",
        paragraphs: [
          "Parts enquiries are welcome from across Malaysia, including Sabah and Sarawak. We confirm item availability, packing, and courier or freight charges directly in your quotation before dispatch.",
        ],
      },
    ],
    ctaType: "parts",
    relatedHref: "/delivery/",
    relatedLabel: "Read Delivery & Coverage Details",
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
