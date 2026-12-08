import { siteConfig, SITE_URL } from "@/data/site";

export interface PartsWhatsAppPayload {
  itemName?: string;
  stockId?: string;
  pageUrl?: string;
  machineModel?: string;
  partNumber?: string;
  quantity?: string;
  location?: string;
  notes?: string;
}

export interface MachineWhatsAppPayload {
  actionType: "ask" | "inspect" | "delivery";
  machineName?: string;
  stockId?: string;
  pageUrl?: string;
  location?: string;
  preferredDate?: string;
  notes?: string;
}

export function resolvePageUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return SITE_URL;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${cleanPath}`;
}

export function buildPartsWhatsAppMessage(payload: PartsWhatsAppPayload): string {
  const lines: string[] = ["Hello Ah Ming (TSL Parts & Machinery),"];

  if (payload.itemName) {
    lines.push(`I would like to enquire about: ${payload.itemName}`);
  } else {
    lines.push("I would like to enquire about spare parts.");
  }

  if (payload.stockId) lines.push(`Stock ID: ${payload.stockId}`);
  if (payload.partNumber) lines.push(`Part No.: ${payload.partNumber}`);
  if (payload.machineModel) lines.push(`Machine Brand / Model: ${payload.machineModel}`);
  if (payload.quantity) lines.push(`Quantity: ${payload.quantity}`);
  if (payload.location) lines.push(`Delivery Location: ${payload.location}`);
  if (payload.notes) lines.push(`Details: ${payload.notes}`);
  if (payload.pageUrl) lines.push(`Page: ${resolvePageUrl(payload.pageUrl)}`);

  return lines.join("\n");
}

export function buildPartsWhatsAppUrl(payload: PartsWhatsAppPayload): string {
  const message = buildPartsWhatsAppMessage(payload);
  return `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMachineWhatsAppMessage(payload: MachineWhatsAppPayload): string {
  const headerByAction: Record<MachineWhatsAppPayload["actionType"], string> = {
    ask: "I would like to ask about this machine",
    inspect: "I would like to arrange a yard inspection for this machine",
    delivery: "I would like to request a delivery quote for this machine",
  };

  const lines: string[] = ["Hello Miss Tan (TSL Parts & Machinery),"];

  if (payload.machineName) {
    lines.push(`${headerByAction[payload.actionType]}: ${payload.machineName}`);
  } else {
    lines.push(`${headerByAction[payload.actionType]}.`);
  }

  if (payload.stockId) lines.push(`Stock ID: ${payload.stockId}`);
  if (payload.preferredDate) lines.push(`Preferred Date / Timing: ${payload.preferredDate}`);
  if (payload.location) lines.push(`Delivery Location: ${payload.location}`);
  if (payload.notes) lines.push(`Notes: ${payload.notes}`);
  if (payload.pageUrl) lines.push(`Page: ${resolvePageUrl(payload.pageUrl)}`);

  return lines.join("\n");
}

export function buildMachineWhatsAppUrl(payload: MachineWhatsAppPayload): string {
  const message = buildMachineWhatsAppMessage(payload);
  return `${siteConfig.contacts.machines.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildOfficeMailtoUrl(subject: string, body: string): string {
  const base = siteConfig.contacts.office.emailHref || "mailto:kansai1966@hotmail.com";
  return `${base}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
