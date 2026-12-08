import React from "react";
import Image from "next/image";
import type { IllustrationKey } from "@/data/media";
import { TechnicalIllustration } from "./TechnicalIllustration";

interface MediaFrameProps {
  src?: string | null;
  alt: string;
  hasRealPhoto?: boolean;
  illustration: IllustrationKey;
  theme?: "light" | "dark";
  badgeText?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  hasRealPhoto = false,
  illustration,
  theme = "light",
  badgeText,
  aspectClassName = "aspect-[16/10]",
  priority = false,
}: MediaFrameProps) {
  const showPhoto = Boolean(hasRealPhoto && src);

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[#D0D7E2] ${
        theme === "light" ? "bg-[#F1F4F8]" : "bg-[#111418]"
      } ${aspectClassName}`}
    >
      {showPhoto && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between">
          <div className="relative flex-1 min-h-0">
            <TechnicalIllustration
              kind={illustration}
              theme={theme}
              palette="green-red"
              className="h-full w-full"
            />
          </div>
          {badgeText !== "" && (
            <div
              className={`border-t px-3 py-1.5 text-[11px] font-medium tracking-wide ${
                theme === "light"
                  ? "border-[#D0D7E2] bg-white/90 text-[#525D6B]"
                  : "border-white/10 bg-[#111418] text-[#DEDCD5]"
              }`}
            >
              {badgeText || "Technical illustration — real photo pending"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
