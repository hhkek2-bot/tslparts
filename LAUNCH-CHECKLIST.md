# TSL Parts & Machinery — Pre-Launch Confirmation Checklist

> Internal maintenance checklist. Do not expose unconfirmed claims or placeholder copy on public production pages.

## 1. Domain, DNS & Indexing
- [ ] Point `tslparts.com` (and `www.tslparts.com` 301 redirect) in GoDaddy DNS to hosting provider with active SSL.
- [ ] Confirm `NEXT_PUBLIC_SITE_URL=https://tslparts.com` and ensure `NEXT_PUBLIC_PREVIEW_NOINDEX` is NOT set on production.
- [ ] Verify `https://tslparts.com/robots.txt`, `https://tslparts.com/sitemap.xml`, and `https://tslparts.com/llms.txt` in production.
- [ ] Submit sitemap to Google Search Console and Bing Webmaster Tools (critical for ChatGPT / Copilot search).
- [ ] Create / verify Google Business Profile matching exact Name, Address, and Phone (`Lot 6015-1488-1C, Batu 7½, Jalan Ipoh, 68100 Batu Caves, Selangor, Malaysia`).

## 2. Business Details & Operations Still to Confirm
- [ ] Operating hours (weekdays / Saturday / public holidays).
- [ ] Exact Google Maps Place ID or coordinates if an embedded map is desired later.
- [ ] Business registration number (SSM) if required on invoices / legal footer.
- [ ] Dedicated repair & rental contact person / mobile WhatsApp if different from office `+60 3-6188 6998` / `kansai1966@hotmail.com`.
- [ ] Optional domain email (e.g., `sales@tslparts.com`) forwarding to `kansai1966@hotmail.com`.

## 3. Real Photos & Inventory Upload
- [ ] Replace technical illustrations in `public/images/tsl/` with verified TSL yard, workshop, spare parts, and mini excavator photographs (update `src/data/media.ts`).
- [ ] Add verified spare parts records to `src/data/parts.ts` (`isSample: false`) with accurate condition (`used` / `reconditioned` / `new` / `unspecified`), provenance (`genuine-oem` / `aftermarket` / `unverified`), availability, and approved pricing or quotation mode.
- [ ] Add verified machines for sale to `src/data/machines.ts` (`isSample: false`) with distinct manufacture / import / reconditioning years, meter readings, and inspection notes.
- [ ] Confirm rental fleet classes, attachment options, operator availability, and deposit/transport terms before publishing rental rates.

## 4. Delivery, Warranty & Legal Pages
- [ ] Confirm standard Peninsular Malaysia courier / lorry arrangements and Sabah & Sarawak air/sea freight options for `/delivery/`.
- [ ] Confirm specific warranty and return policies for used parts, reconditioned parts, and used machines for `/warranty-returns/`.
- [ ] Review and approve `/privacy/` and `/terms/` drafts, then remove `robots: { index: false }` once approved.
