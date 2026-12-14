import React from "react";
import { localizedContent } from "@/data/translations";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedSparePartsPage } from "@/components/LocalizedSparePartsPage";

const t = localizedContent.zh;

export const metadata = buildPageMetadata({
  title: t.partsMeta.title,
  description: t.partsMeta.description,
  path: t.partsPath,
  locale: t.ogLocale,
  hreflangBase: "spare-parts",
});

export default function ChineseSparePartsPage() {
  return <LocalizedSparePartsPage locale="zh" />;
}
