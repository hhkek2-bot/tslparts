# TSL Parts & Machinery (`tslparts.com`) — Project Instructions (`AGENTS.md`)

> Authoritative operating specification for any engineer, designer, copywriter, or AI coding agent working in `/Users/kekheanhooi/Documents/New project/tsl-parts-machinery`.

---

## 1. Business Ground Truth & Strict Anti-Fabrication Rules

- **Company:** `TSL Parts & Machinery (M) Sdn Bhd` (`TSL Parts & Machinery`)
- **Domain:** `https://tslparts.com` (configurable via `NEXT_PUBLIC_SITE_URL`)
- **Base & Yard Address:** `Lot 6015-1488-1C, Batu 7½, Jalan Ipoh, 68100 Batu Caves, Selangor, Malaysia`
- **Direct Contact Routing (Never Mix Recipients):**
  - **Spare Parts Enquiries:** `Ah Ming` · `+60 16-337 1616` · `https://wa.me/60163371616`
  - **Mini Excavator Sales:** `Miss Tan` · `+60 16-216 1988` · `https://wa.me/60162161988`
  - **Servicing, Repairs & Rental:** `TSL Office` · `kansai1966@hotmail.com` (plus WhatsApp Ah Ming `+60 16-337 1616` for repairs/parts & Miss Tan `+60 16-216 1988` for rental/machines)
- **Coverage Separation Rule (Never Conflate These Four):**
  1. **Parts Delivery:** `"Parts enquiries welcome from across Malaysia, including Sabah and Sarawak."`
  2. **Machine Transport:** Low-loader / carrier transport arranged by quotation.
  3. **Workshop & On-Site Repairs:** Based in Batu Caves, Selangor; on-site checks subject to confirmation.
  4. **Rental Mobilisation:** Confirmed per enquiry by machine class, site location, and dates.
- **Zero-Fabrication Guardrail:**
  - Never invent stock counts, prices, years of experience, reviews, ratings, customer logos, response times, certifications, operating hours, GPS coordinates, or authorised-dealer claims.
  - Keep `used`, `reconditioned`, `new`, and `unspecified` strictly distinct; keep `genuine-oem`, `aftermarket`, and `unverified` provenance distinct; keep `manufactureYear`, `importYear`, and `reconditionYear` distinct.
  - Sample/development records (`isSample: true`) must never appear in production builds, sitemaps, or JSON-LD.
- **Brand Separation:** Keep TSL Parts & Machinery completely isolated from `Antbuildz.ai`, `Antbuildz.com`, and `RYE AI Labs` assets unless explicitly instructed.

---

## 2. Visual Design System (OEM Blue · Black · Gold · Silver · White)

Designed to match global Tier-1 equipment manufacturers using a disciplined **65 / 20 / 10 / 4 / 1** visual ratio so all five requested colors stay bright, legible, and authoritative:

- **White (`#FFFFFF`, ~65%):** Primary page canvas, photo frames, high-clarity content sections.
- **Silver (`#F1F4F8` surface / `#D0D7E2` borders / `#94A3B8` subtle metallic trim, ~20%):** Clean metallic section alternation, hairlines, spec table dividers.
- **Deep Industrial Blue (`#0B3B75` primary / `#072852` utility bar & footer, ~10%):** Hero background, utility header, table headers, trust badges, footer.
- **Matte Black (`#111418`, ~4%):** Primary headlines, crisp dark typography, high-contrast button text on Gold, structural accents.
- **Metallic Gold (`#E0B422` / hover `#C89D18`, ~1–3%):** Selective high-visibility CTA accents (**"Find My Part"**, **"Search Parts"**, directional circles, key badges). **Always pair Gold backgrounds with Matte Black (`#111418`) text** for accessible contrast.
- **Typography & Scale:** `Barlow` (wide industrial grotesque, weights 600/700/800, crisp `-0.015em` tracking for all headings & display numbers) + `Inter` (weights 400/500/600/700, `16px` base body copy, minimum `14px` UI descriptions, `tabular-nums` on phone numbers and stock IDs). Max container `1280px`. Picture-first, box-free minimalist layout with generous whitespace and full `prefers-reduced-motion` support.
- **Font Color Hierarchy:** Primary headings `#111418` (Matte Black), body copy `#374151` (Dark Slate — high legibility in bright conditions), section kickers & interactive links `#0B3B75` (Deep Industrial Blue), hero overlay `#FFFFFF` / `#F1F5F9` with selective `#E0B422` Gold accent.

---

## 3. Required Professional Capabilities & Skills

Before making design, copy, or search-architecture changes in this repository, apply these disciplines (and load matching OpenCode skills when available):

1. **UI/UX & Frontend Design (`impeccable`, `variant-design`, `vercel-react-best-practices`):**
   - Picture-first machinery & spare-parts presentation; real polished TSL photos under `public/images/tsl/`.
   - Mobile-first tap targets, zero horizontal overflow across `1440px`, `768px`, and `390px`, accessible semantic HTML, visible focus rings, and non-obstructing sticky mobile actions.
2. **B2B Industrial Copywriting (`copywriting`, `copy-editing`):**
   - Direct, practical machinery-operator voice. Short scannable labels over walls of text.
   - Zero AI copywriting tells (`"it's not X, it's Y"`, `"no X, no Y, no Z"`, broetry, or corporate fluff).
3. **SEO, GEO & AEO Engineering (`ai-seo`, `seo-audit`):**
   - Server-rendered / statically prerendered HTML on every public indexable route (`trailingSlash: true`).
   - Clean `robots.txt` permitting `Googlebot`, `Bingbot`, `Google-Extended`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`.
   - Dynamic `sitemap.xml` and `/llms.txt` covering all public routes, categories, and verified inventory.
   - Grounded JSON-LD (`AutoPartsStore`, `BreadcrumbList`, `FAQPage`, `ItemList`, and `Product` only from verified data).
   - 40–60 word extractable answer blocks, measurement/fitment checklists, and Quick Reference tables on category & segregation pages so Google AI Overviews, ChatGPT, and Perplexity cite `tslparts.com` accurately.

---

## 4. Equipment & Spare Parts Segregation Rules

- **Primary Identity:** Mini excavators (parts #1, used/reconditioned machine sales #2, servicing/repairs #3, rental #4).
- **8 Segregated Excavator Spare-Part Systems (`src/data/categories.ts`):**
  1. `hydraulic-pumps` — Hydraulic Pumps & Control Valves
  2. `final-drives-travel-motors` — Final Drives & Travel Motors
  3. `engines-engine-parts` — Engines & Engine Parts
  4. `undercarriage-tracks` — Undercarriage, Rollers & Tracks
  5. `cylinders-seal-kits` — Cylinders & Seal Kits
  6. `buckets-pins-attachments` — Buckets, Pins & Attachments
  7. `booms-arms-structural` — Booms, Arms, Cabs & Frame Parts
  8. `electrical-cooling-controls` — Starters, Alternators & Cab Controls
- **Equipment Class Segregation:** Keep mini excavators (`Komatsu`, `Yanmar`, `Kubota`, `Hitachi`, `IHI`) clearly separated from non-mini-excavator machinery (`Komatsu D20PG` crawler dozer, `Asseado` tracked crawler dumper, compact tractors, forklifts) across `/excavator-parts-categories/` and `/used-mini-excavators/`.

---

## 5. Honest Enquiry & Photo Handling

- Never simulate a "form submitted" success state when opening WhatsApp (`wa.me`) or `mailto:`. Always label buttons honestly (`"Continue in WhatsApp"`, `"Open Email Client"`) and provide a `"Copy Message"` clipboard fallback.
- For photo part-identification on `/find-my-part/`, instruct buyers to attach their 3 photos (nameplate, part beside tape measure, wider machine view) directly inside WhatsApp with Ah Ming.

---

## 6. Verification Gate Before Finishing Any Change

1. `npm run typecheck && npm run lint && npm run build` — zero TypeScript, ESLint, or Next.js build errors.
2. Verify rendered pages at `1440px` (desktop), `768px` (tablet), and `390px` (mobile): zero console errors, zero broken images (`naturalWidth > 0`), and zero horizontal overflow (`scrollWidth === clientWidth`).
3. Verify `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and structured JSON-LD remain valid and free of sample/draft pages.
