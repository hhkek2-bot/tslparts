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
    question: "How do I identify a mini excavator spare part if I don't know the part number?",
    answer:
      "Send Ah Ming three clear WhatsApp photos: (1) the machine model and serial nameplate, (2) the damaged or removed part beside a measuring tape, and (3) an overall view of the machine. We can check dimensions, bolt counts, and port layouts from photos before quoting.",
  },
  {
    id: "used-vs-recon",
    category: "parts",
    question: "What is the difference between used, reconditioned, and new items at TSL?",
    answer:
      "Used parts and machines are sold in inspected working or as-described condition with known wear noted where documented. Reconditioned items have had specific repair or servicing work carried out—ask us exactly which components were serviced rather than assuming a full rebuild. New items remain labelled as new.",
  },
  {
    id: "machine-inspection",
    category: "machines",
    question: "Can I inspect a used or reconditioned mini excavator before buying?",
    answer:
      "Yes. Contact Miss Tan on WhatsApp or phone to confirm current availability and arrange an inspection at our Batu Caves, Selangor yard. We keep manufacture year, import year, and any reconditioning work distinct and encourage buyers to check meter readings and hydraulics in person.",
  },
  {
    id: "delivery-malaysia",
    category: "delivery",
    question: "Do you handle parts enquiries from Sabah, Sarawak, and outside Selangor?",
    answer:
      "Yes—parts enquiries are welcome from across Malaysia, including Sabah and Sarawak. Share the part details and your delivery town or postcode so we can include packing and freight or courier options in your quotation. Repair attendance and rental mobilisation are confirmed separately from parts shipping.",
  },
  {
    id: "warranty-terms",
    category: "warranty",
    question: "Do spare parts and used machines come with a warranty?",
    answer:
      "Warranty and return terms depend on the specific part, machine, and condition. Because used, reconditioned, and replacement items carry different terms, please confirm the applicable warranty or return arrangement in writing on your quotation before purchase.",
  },
];
