import React from "react";
import type { IllustrationKey } from "@/data/media";

interface TechnicalIllustrationProps {
  kind: IllustrationKey;
  theme?: "light" | "dark";
  palette?: "yellow" | "green-red";
  className?: string;
}

export function TechnicalIllustration({
  kind,
  theme = "light",
  palette = "green-red",
  className = "w-full h-full",
}: TechnicalIllustrationProps) {
  const isLight = theme === "light";
  const isGreenRed = palette === "green-red";
  const bg = isLight ? (isGreenRed ? "#F1F4F8" : "#F6F5F0") : "#111418";
  const surface = isLight ? "#FFFFFF" : "#22282D";
  const surfaceAlt = isLight ? (isGreenRed ? "#E2E8F0" : "#ECEAE2") : "#2A3136";
  const strokeMain = isLight ? "#111418" : "#F4C430";
  const strokeSub = isLight ? "#626A70" : "#DEDCD5";
  const gridColor = isLight ? (isGreenRed ? "#0B3B75" : "#111418") : "#F4C430";
  const gridOpacity = isLight ? "0.06" : "0.12";
  const accentFill = isGreenRed ? "#15803D" : "#F4C430";
  const secondaryFill = isGreenRed ? "#DC2626" : "#111418";
  const labelColor = isLight ? (isGreenRed ? "#0B3B75" : "#626A70") : "#F4C430";

  switch (kind) {
    case "mini-excavator-hero":
    case "machine-inspection":
      return (
        <svg
          viewBox="0 0 640 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Mini excavator technical elevation illustration"
        >
          <rect width="640" height="420" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 70H640M0 140H640M0 210H640M0 280H640M0 350H640" />
            <path d="M80 0V420M160 0V420M240 0V420M320 0V420M400 0V420M480 0V420M560 0V420" />
          </g>
          {/* Soft ground shadow */}
          <ellipse cx="265" cy="352" rx="205" ry="12" fill={isLight ? "#DEDCD5" : "#0D1012"} />
          <line x1="48" y1="348" x2="592" y2="348" stroke={strokeSub} strokeWidth="1.5" strokeDasharray="6 6" />

          {/* Dozer Blade */}
          <path d="M124 318L94 344H136V306L124 318Z" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <line x1="136" y1="322" x2="176" y2="322" stroke={strokeMain} strokeWidth="4.5" />

          {/* Track & Undercarriage */}
          <rect x="166" y="294" width="214" height="50" rx="25" fill="#111418" stroke={strokeMain} strokeWidth="2.5" />
          <rect x="184" y="308" width="178" height="22" rx="11" fill="#2A3136" stroke="#626A70" strokeWidth="1.5" />
          <circle cx="192" cy="319" r="14" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="354" cy="319" r="14" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="235" cy="332" r="5.5" fill={accentFill} />
          <circle cx="273" cy="332" r="5.5" fill={accentFill} />
          <circle cx="311" cy="332" r="5.5" fill={accentFill} />

          {/* Swing Ring */}
          <rect x="234" y="278" width="78" height="16" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />

          {/* Upper House & Cab */}
          <path
            d="M214 278H398C410 278 418 268 418 256V214C418 202 408 194 396 194H344L322 124H236L218 202V278H214Z"
            fill={accentFill}
            stroke={strokeMain}
            strokeWidth="2.5"
          />
          {/* Rear Counterweight stripe */}
          <path d="M358 202H414V270H358V202Z" fill="#111418" />
          <rect x="372" y="220" width="28" height="8" rx="2" fill={secondaryFill === "#111418" ? accentFill : secondaryFill} />
          <rect x="372" y="236" width="28" height="8" rx="2" fill={accentFill} />

          {/* Cab Window */}
          <path d="M244 134H314L332 196H232L244 134Z" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <line x1="278" y1="134" x2="278" y2="196" stroke={strokeMain} strokeWidth="2" />

          {/* Boom & Arm */}
          <path
            d="M236 224L146 104L172 92L262 204L236 224Z"
            fill={accentFill}
            stroke={strokeMain}
            strokeWidth="2.5"
          />
          <path
            d="M146 104L96 232L122 240L172 118L146 104Z"
            fill={surface}
            stroke={strokeMain}
            strokeWidth="2.5"
          />

          {/* Hydraulic Cylinders */}
          <line x1="218" y1="210" x2="178" y2="148" stroke="#111418" strokeWidth="6" strokeLinecap="round" />
          <line x1="178" y1="148" x2="164" y2="126" stroke={strokeSub} strokeWidth="3" strokeLinecap="round" />
          <line x1="168" y1="100" x2="132" y2="148" stroke="#111418" strokeWidth="5" strokeLinecap="round" />

          {/* Bucket */}
          <path
            d="M96 234L66 266C58 274 62 292 78 294L118 296L122 242L96 234Z"
            fill="#111418"
            stroke={strokeMain}
            strokeWidth="2.5"
          />
          <path d="M72 294L62 308M86 295L78 309M102 296L96 310" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />

          {/* Pivot Pins */}
          <circle cx="158" cy="110" r="5" fill={secondaryFill === "#111418" ? accentFill : secondaryFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="109" cy="237" r="5" fill={secondaryFill === "#111418" ? accentFill : secondaryFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="242" cy="216" r="5" fill={surface} stroke={strokeMain} strokeWidth="2" />

          <text x="36" y="38" fill={labelColor} fontSize="11" fontFamily="monospace" fontWeight="700" letterSpacing="1.2">
            MINI EXCAVATOR // PARTS · SALES · REPAIRS · RENTAL
          </text>
        </svg>
      );

    case "hydraulic-pumps":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Hydraulic pump illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <rect x="74" y="68" width="146" height="84" rx="8" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <rect x="220" y="84" width="56" height="52" rx="4" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <path d="M44 98H74V122H44V98Z" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <line x1="26" y1="110" x2="44" y2="110" stroke={strokeMain} strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="44" width="32" height="24" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <rect x="160" y="44" width="32" height="24" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <circle cx="147" cy="110" r="24" stroke={strokeMain} strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="147" cy="110" r="9" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
        </svg>
      );

    case "final-drives-travel-motors":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Final drive illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <circle cx="180" cy="112" r="68" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="180" cy="112" r="46" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <circle cx="180" cy="112" r="16" fill="#111418" stroke={strokeMain} strokeWidth="2" />
          <circle cx="180" cy="81" r="10" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="153" cy="128" r="10" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="207" cy="128" r="10" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="180" cy="56" r="3" fill={strokeMain} />
          <circle cx="219" cy="73" r="3" fill={strokeMain} />
          <circle cx="236" cy="112" r="3" fill={strokeMain} />
          <circle cx="219" cy="151" r="3" fill={strokeMain} />
          <circle cx="180" cy="168" r="3" fill={strokeMain} />
          <circle cx="141" cy="151" r="3" fill={strokeMain} />
          <circle cx="124" cy="112" r="3" fill={strokeMain} />
          <circle cx="141" cy="73" r="3" fill={strokeMain} />
        </svg>
      );

    case "engines-engine-parts":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Diesel engine illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <rect x="86" y="70" width="164" height="90" rx="6" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <rect x="104" y="46" width="128" height="24" rx="4" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <rect x="250" y="86" width="32" height="58" fill="#111418" stroke={strokeMain} strokeWidth="2" />
          <circle cx="118" cy="116" r="15" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <circle cx="168" cy="116" r="15" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <circle cx="218" cy="116" r="15" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <rect x="126" y="160" width="84" height="16" fill="#111418" />
        </svg>
      );

    case "undercarriage-tracks":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Undercarriage and rubber track illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <rect x="52" y="78" width="256" height="72" rx="36" fill="#111418" stroke={strokeMain} strokeWidth="2.5" />
          <rect x="76" y="96" width="208" height="36" rx="18" fill={surfaceAlt} stroke="#626A70" strokeWidth="2" />
          <circle cx="88" cy="114" r="20" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="272" cy="114" r="20" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="142" cy="134" r="9" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="180" cy="134" r="9" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <circle cx="218" cy="134" r="9" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
        </svg>
      );

    case "cylinders-seal-kits":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Hydraulic cylinder and seal kit illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <rect x="64" y="90" width="136" height="44" rx="4" fill={accentFill} stroke={strokeMain} strokeWidth="2.5" />
          <rect x="200" y="102" width="96" height="20" fill={surface} stroke={strokeMain} strokeWidth="2" />
          <circle cx="52" cy="112" r="14" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="308" cy="112" r="12" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <rect x="184" y="86" width="16" height="52" fill="#111418" />
        </svg>
      );

    case "buckets-pins-attachments":
    case "booms-arms-structural":
    case "electrical-cooling-controls":
      return (
        <svg viewBox="0 0 360 220" fill="none" className={className} role="img" aria-label="Excavator bucket and pins illustration">
          <rect width="360" height="220" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220" />
          </g>
          <path
            d="M116 64H212L244 130C248 152 232 170 208 170H120C96 170 88 146 98 124L116 64Z"
            fill={accentFill}
            stroke={strokeMain}
            strokeWidth="2.5"
          />
          <circle cx="138" cy="84" r="10" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <circle cx="188" cy="84" r="10" fill={surface} stroke={strokeMain} strokeWidth="2.5" />
          <path d="M120 170L112 190M154 170L148 190M188 170L184 190M220 170L220 190" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case "workshop-bay":
    default:
      return (
        <svg viewBox="0 0 560 320" fill="none" className={className} role="img" aria-label="Batu Caves workshop bay illustration">
          <rect width="560" height="320" fill={bg} />
          <g opacity={gridOpacity} stroke={gridColor} strokeWidth="1">
            <path d="M0 64H560M0 128H560M0 192H560M0 256H560M70 0V320M140 0V320M210 0V320M280 0V320M350 0V320M420 0V320M490 0V320" />
          </g>
          <rect x="44" y="54" width="472" height="212" rx="8" fill={surface} stroke={strokeMain} strokeWidth="2" />
          <rect x="74" y="88" width="190" height="144" rx="6" fill={accentFill} stroke={strokeMain} strokeWidth="2" />
          <rect x="296" y="88" width="190" height="64" rx="6" fill={surfaceAlt} stroke={strokeMain} strokeWidth="2" />
          <rect x="296" y="168" width="190" height="64" rx="6" fill="#111418" />
          <text x="92" y="152" fill="#111418" fontSize="14" fontFamily="monospace" fontWeight="700">HYDRAULIC &amp; ENGINE</text>
          <text x="92" y="172" fill="#111418" fontSize="12" fontFamily="monospace">ASSESSMENT BAY</text>
          <text x="314" y="124" fill="#111418" fontSize="12" fontFamily="monospace" fontWeight="700">USED PARTS CHECK</text>
          <text x="314" y="204" fill="#F4C430" fontSize="12" fontFamily="monospace" fontWeight="700">UNDERCARRIAGE &amp; PINS</text>
        </svg>
      );
  }
}
