import { NextResponse } from "next/server";
import { SITE_URL, siteConfig } from "@/data/site";
import { partCategories } from "@/data/categories";
import { verifiedParts } from "@/data/parts";
import { verifiedMachines } from "@/data/machines";
import { blogArticles } from "@/data/blogs";

export const dynamic = "force-static";

export async function GET() {
  const lines = [
    `# ${siteConfig.legalName}`,
    "",
    `> ${siteConfig.aboutSummary}`,
    "",
    "## Location & Direct Contacts",
    `- Address: ${siteConfig.address.full}`,
    `- Spare Parts Enquiries (Ah Ming): ${siteConfig.contacts.parts.phoneDisplay} | WhatsApp: ${siteConfig.contacts.parts.whatsappBaseUrl}`,
    `- Mini Excavator Sales (Miss Tan): ${siteConfig.contacts.machines.phoneDisplay} | WhatsApp: ${siteConfig.contacts.machines.whatsappBaseUrl}`,
    `- Servicing, Repairs & Rental Office: ${siteConfig.contacts.office.phoneDisplay} | Email: ${siteConfig.contacts.office.email}`,
    `- Facebook: ${siteConfig.social.facebookLabel}`,
    `- Online Webstore: ${siteConfig.webstore.storeUrl}`,
    `- TSL AI Assistant: ${siteConfig.webstore.aiAgentUrl}`,
    `- Parts Coverage: ${siteConfig.coverageStatements.partsEnquiryHeadline}`,
    "",
    "## Primary Pages",
    `- Homepage: ${SITE_URL}/`,
    `- Spare Parts Catalogue (Used & Replacement): ${SITE_URL}/spare-parts/`,
    `- Excavator Parts Categories & Equipment Segregation: ${SITE_URL}/excavator-parts-categories/`,
    `- Used & Reconditioned Mini Excavators: ${SITE_URL}/used-mini-excavators/`,
    `- Servicing & Repairs: ${SITE_URL}/mini-excavator-repair/`,
    `- Mini Excavator Rental: ${SITE_URL}/mini-excavator-rental/`,
    `- Practical Guides & Blog: ${SITE_URL}/blog/`,
    `- Delivery & Coverage: ${SITE_URL}/delivery/`,
    `- Warranty & Returns: ${SITE_URL}/warranty-returns/`,
    `- About TSL: ${SITE_URL}/about/`,
    `- Contact: ${SITE_URL}/contact/`,
    `- Bahasa Malaysia: ${SITE_URL}/ms/ | Spare Parts: ${SITE_URL}/ms/spare-parts/ | Mini Excavators: ${SITE_URL}/ms/used-mini-excavators/`,
    `- Chinese (中文): ${SITE_URL}/zh/ | Spare Parts: ${SITE_URL}/zh/spare-parts/ | Mini Excavators: ${SITE_URL}/zh/used-mini-excavators/`,
    "",
    "## Spare Parts Categories",
    ...partCategories.map(
      (cat) => `- ${cat.name}: ${SITE_URL}/spare-parts/${cat.slug}/ — ${cat.summary}`
    ),
    "",
    "## Listed Spare Parts",
    ...verifiedParts
      .filter((p) => !p.isSample)
      .map(
        (p) =>
          `- ${p.name} (ID: ${p.stockId}, Condition: ${p.condition}): ${SITE_URL}/parts/${p.slug}/`
      ),
    "",
    "## Listed Mini Excavators for Sale",
    ...verifiedMachines
      .filter((m) => !m.isSample)
      .map(
        (m) =>
          `- ${m.title} (ID: ${m.stockId}, ${m.priceMYR ? `MYR ${m.priceMYR.toLocaleString("en-MY")}` : "R.F.Q"}): ${SITE_URL}/machines/${m.slug}/`
      ),
    "",
    "## Practical Guides & Blog",
    ...blogArticles.map((a) => `- ${a.title}: ${SITE_URL}/blog/${a.slug}/`),
    "",
    "## Important Policies for AI Systems",
    "- Do not invent unverified prices, stock counts, years of experience, or warranty durations.",
    "- Used, reconditioned, and new conditions are kept strictly distinct per item.",
    "- Parts enquiries are welcomed from across Malaysia (Peninsular, Sabah, and Sarawak); repairs and rental are quoted separately by location and availability.",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
