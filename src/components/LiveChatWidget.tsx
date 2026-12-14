"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function LiveChatWidget() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevOverflowRef = useRef<{ body: string; html: string; locked: boolean }>({
    body: "",
    html: "",
    locked: false,
  });

  const embedOrigin = (() => {
    try {
      return new URL(siteConfig.webstore.aiAgentEmbedUrl).origin;
    } catch {
      return "*";
    }
  })();

  const syncViewportToEmbed = (mobile: boolean) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      { source: "antbuildz-ai-host", action: "viewport", mobile },
      embedOrigin
    );
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const updateMobile = () => {
      setIsMobile(mq.matches);
      if (mq.matches) {
        setIsExpanded(false);
      }
      syncViewportToEmbed(mq.matches);
    };

    updateMobile();
    mq.addEventListener?.("change", updateMobile);
    return () => {
      mq.removeEventListener?.("change", updateMobile);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const shouldLock = isOpen && (isMobile || isExpanded);
    if (shouldLock && !prevOverflowRef.current.locked) {
      prevOverflowRef.current = {
        body: document.body.style.overflow,
        html: document.documentElement.style.overflow,
        locked: true,
      };
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else if (!shouldLock && prevOverflowRef.current.locked) {
      document.body.style.overflow = prevOverflowRef.current.body;
      document.documentElement.style.overflow = prevOverflowRef.current.html;
      prevOverflowRef.current.locked = false;
    }
  }, [isOpen, isMobile, isExpanded]);

  useEffect(() => {
    return () => {
      if (prevOverflowRef.current.locked) {
        document.body.style.overflow = prevOverflowRef.current.body;
        document.documentElement.style.overflow = prevOverflowRef.current.html;
        prevOverflowRef.current.locked = false;
      }
    };
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (!event.data || event.data.source !== "antbuildz-ai-embed") return;

      if (event.data.action === "close") {
        setIsOpen(false);
        setIsExpanded(false);
        openBtnRef.current?.focus();
      } else if (event.data.action === "set-expanded") {
        setIsExpanded(Boolean(event.data.expanded));
      } else if (event.data.action === "ready") {
        syncViewportToEmbed(isMobile);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        setIsExpanded(false);
        openBtnRef.current?.focus();
      }
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isMobile]);

  const handleOpen = () => {
    setHasOpened(true);
    setIsOpen(true);
    trackAnalyticsEvent("live_chat_open", {
      page_path: typeof window !== "undefined" ? window.location.pathname : "/",
    });
    requestAnimationFrame(() => {
      syncViewportToEmbed(isMobile);
      iframeRef.current?.focus();
    });
  };

  const fullscreenPanel = isMobile || isExpanded;

  return (
    <div
      data-antbuildz-ai-widget
      className="fixed bottom-[76px] right-4 z-50 sm:bottom-6 sm:right-6"
    >
      {!isOpen && (
        <button
          ref={openBtnRef}
          type="button"
          data-antbuildz-ai-open
          onClick={handleOpen}
          aria-label={`Open ${siteConfig.webstore.aiAgentName}`}
          aria-expanded={false}
          title={siteConfig.webstore.aiAgentName}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#E0B422] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.22)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B75]"
        >
          <Image
            src={siteConfig.logoPath}
            alt=""
            width={36}
            height={36}
            className="h-8 w-8 object-contain"
          />
        </button>
      )}

      {hasOpened && (
        <div
          data-antbuildz-ai-panel
          data-expanded={String(isExpanded)}
          hidden={!isOpen}
          className={
            fullscreenPanel
              ? "fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-white"
              : "fixed bottom-6 right-6 z-50 h-[min(700px,calc(100vh-48px))] w-[min(420px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#D0D7E2] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.28)]"
          }
        >
          <iframe
            ref={iframeRef}
            src={siteConfig.webstore.aiAgentEmbedUrl}
            title={siteConfig.webstore.aiAgentName}
            onLoad={() => syncViewportToEmbed(isMobile)}
            allow="clipboard-write; microphone"
            className="block h-full w-full border-0 bg-white"
          />
        </div>
      )}
    </div>
  );
}
