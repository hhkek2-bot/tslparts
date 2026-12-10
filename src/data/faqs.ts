export interface FaqItem {
  id: string;
  category: "parts" | "machines" | "delivery" | "warranty";
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    id: "identify-part",
    category: "parts",
    question: "How do I check a spare part if I don't know the part number?",
    answer:
      "WhatsApp Ah Ming (+60 16-337 1616) photos of the machine nameplate and the old part next to a tape measure, or bring the sample to our Batu Caves yard.",
  },
  {
    id: "used-vs-recon",
    category: "parts",
    question: "What is the difference between used, reconditioned, and new items?",
    answer:
      "Used parts and machines are sold in inspected working condition; reconditioned items have had specific repairs or resealing done; new items are unused replacements.",
  },
  {
    id: "machine-inspection",
    category: "machines",
    question: "Can I inspect a mini excavator before buying?",
    answer:
      "Yes. WhatsApp Miss Tan (+60 16-216 1988) to confirm availability and inspect units at our Batu Caves yard.",
  },
  {
    id: "delivery-malaysia",
    category: "delivery",
    question: "Do you supply parts to Sabah, Sarawak, and outside Selangor?",
    answer:
      "Yes. Parts enquiries are welcome across Malaysia, including Sabah and Sarawak, with freight or courier quoted before dispatch.",
  },
  {
    id: "warranty-terms",
    category: "warranty",
    question: "Do parts and machines come with a warranty?",
    answer:
      "Terms depend on the specific part or machine condition and are confirmed on your quotation before purchase.",
  },
];
