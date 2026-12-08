"use client";

import React, { createContext, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { ClipboardList, MessageSquare, Plus, Trash2, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { CopyMessageButton } from "./CopyMessageButton";

export interface QuoteTrayItem {
  id: string;
  name: string;
  stockId?: string;
  partNumber?: string | null;
  machineModel?: string;
  quantity: number;
  url?: string;
}

interface QuoteTrayContextValue {
  items: QuoteTrayItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<QuoteTrayItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearTray: () => void;
}

const QuoteTrayContext = createContext<QuoteTrayContextValue | null>(null);

const STORAGE_KEY = "tsl_parts_quote_tray_v1";
const EMPTY_ITEMS: QuoteTrayItem[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: QuoteTrayItem[] = EMPTY_ITEMS;

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): QuoteTrayItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): QuoteTrayItem[] {
  return EMPTY_ITEMS;
}

function writeItems(next: QuoteTrayItem[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

export function useQuoteTray() {
  const ctx = useContext(QuoteTrayContext);
  if (!ctx) {
    throw new Error("useQuoteTray must be used inside QuoteTrayProvider");
  }
  return ctx;
}

export function QuoteTrayProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [quickCustomPart, setQuickCustomPart] = useState("");

  function addItem(incoming: Omit<QuoteTrayItem, "quantity"> & { quantity?: number }) {
    const current = getSnapshot();
    const existing = current.find((i) => i.id === incoming.id);
    const next = existing
      ? current.map((i) =>
          i.id === incoming.id
            ? { ...i, quantity: i.quantity + (incoming.quantity || 1) }
            : i
        )
      : [...current, { ...incoming, quantity: incoming.quantity || 1 }];
    writeItems(next);
    setIsOpen(true);
  }

  function removeItem(id: string) {
    writeItems(getSnapshot().filter((i) => i.id !== id));
  }

  function updateQuantity(id: string, quantity: number) {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    writeItems(
      getSnapshot().map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }

  function clearTray() {
    writeItems([]);
  }

  function handleAddQuickItem(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = quickCustomPart.trim();
    if (!trimmed) return;
    addItem({
      id: `custom-${Date.now()}`,
      name: trimmed,
    });
    setQuickCustomPart("");
  }

  const formattedMessage = useMemo(() => {
    const lines = [
      "Hello Ah Ming (TSL Parts & Machinery),",
      "Please quote availability and price for the following parts list:",
      "",
    ];
    items.forEach((item, idx) => {
      const details = [
        `${idx + 1}. ${item.name} (Qty: ${item.quantity})`,
        item.stockId ? `   Stock ID: ${item.stockId}` : null,
        item.partNumber ? `   Part No.: ${item.partNumber}` : null,
        item.machineModel ? `   Machine: ${item.machineModel}` : null,
        item.url ? `   Link: ${item.url}` : null,
      ].filter(Boolean);
      lines.push(...(details as string[]));
    });
    if (deliveryLocation.trim()) {
      lines.push("", `Delivery location: ${deliveryLocation.trim()}`);
    }
    return lines.join("\n");
  }, [items, deliveryLocation]);

  const whatsappHref = `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  return (
    <QuoteTrayContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearTray,
      }}
    >
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#111418]/60"
          role="dialog"
          aria-modal="true"
          aria-label="Parts Enquiry List"
        >
          <div className="flex h-full w-full max-w-md flex-col bg-[#F1F4F8] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D0D7E2] bg-[#0B3B75] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ClipboardList className="h-5 w-5 text-white" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                    Parts Enquiry List ({items.length})
                  </h2>
                  <p className="text-xs text-[#E2E8F0]">
                    Bundle parts into one WhatsApp message to Ah Ming
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded p-1.5 text-[#DEDCD5] hover:bg-white/10 hover:text-white"
                aria-label="Close parts enquiry list"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <form onSubmit={handleAddQuickItem} className="flex gap-2">
                <input
                  type="text"
                  value={quickCustomPart}
                  onChange={(e) => setQuickCustomPart(e.target.value)}
                  placeholder="Add part name or part no. (e.g. KX080-3 roller)"
                  aria-label="Add custom part to enquiry list"
                  className="flex-1 rounded border border-[#DEDCD5] bg-white px-3 py-2 text-sm text-[#111418] placeholder:text-[#626A70]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded bg-[#0B3B75] px-3 py-2 text-sm font-medium text-white hover:bg-[#072852]"
                >
                  <Plus className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </form>

              {items.length === 0 ? (
                <div className="rounded-md border border-dashed border-[#DEDCD5] bg-white p-6 text-center">
                  <p className="text-sm font-medium text-[#111418]">
                    Your parts enquiry list is empty.
                  </p>
                  <p className="mt-1 text-xs text-[#626A70]">
                    Add parts from the catalogue or type a custom part name above to send a combined trade or repair quotation request.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-md border border-[#DEDCD5] bg-white p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#111418]">
                            {item.name}
                          </p>
                          {item.stockId && (
                            <p className="text-xs text-[#626A70]">
                              Stock ID: {item.stockId}
                            </p>
                          )}
                          {item.partNumber && (
                            <p className="text-xs text-[#626A70]">
                              Part No.: {item.partNumber}
                            </p>
                          )}
                          {item.machineModel && (
                            <p className="text-xs text-[#626A70]">
                              Machine: {item.machineModel}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="rounded p-1 text-[#626A70] hover:bg-[#F7F6F2] hover:text-red-700"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <label
                          htmlFor={`qty-${item.id}`}
                          className="text-xs font-medium text-[#626A70]"
                        >
                          Qty:
                        </label>
                        <input
                          id={`qty-${item.id}`}
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, Number(e.target.value) || 1)
                          }
                          className="w-20 rounded border border-[#DEDCD5] px-2 py-1 text-xs text-[#111418]"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div>
                <label
                  htmlFor="tray-delivery-location"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111418]"
                >
                  Delivery Location (Optional — Peninsular, Sabah or Sarawak)
                </label>
                <input
                  id="tray-delivery-location"
                  type="text"
                  value={deliveryLocation}
                  onChange={(e) => setDeliveryLocation(e.target.value)}
                  placeholder="e.g. Shah Alam, Johor Bahru, Kuching, Kota Kinabalu"
                  className="mt-1.5 w-full rounded border border-[#DEDCD5] bg-white px-3 py-2 text-sm text-[#111418] placeholder:text-[#626A70]"
                />
              </div>
            </div>

            <div className="border-t border-[#D0D7E2] bg-white p-5 space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex w-full items-center justify-center gap-2 rounded bg-[#E0B422] px-4 py-3 text-sm font-bold text-[#111418] transition-colors hover:bg-[#C89D18] ${
                  items.length === 0 ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Continue in WhatsApp (Ah Ming)</span>
              </a>
              <div className="flex gap-2">
                <CopyMessageButton
                  text={formattedMessage}
                  label="Copy Parts List"
                  className="flex-1"
                />
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearTray}
                    className="rounded border border-[#DEDCD5] px-3 py-2 text-xs font-medium text-[#626A70] hover:border-[#111418] hover:text-[#111418]"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="text-[11px] leading-relaxed text-[#626A70]">
                Opening WhatsApp does not submit an order automatically. You can attach part or nameplate photos once the chat opens.
              </p>
            </div>
          </div>
        </div>
      )}
    </QuoteTrayContext.Provider>
  );
}
