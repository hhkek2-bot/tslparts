import React from "react";
import { localizedContent } from "@/data/translations";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";

const t = localizedContent.zh;

export const metadata = buildPageMetadata({
  title: t.homeMeta.title,
  description: t.homeMeta.description,
  path: t.homePath,
  absoluteTitle: true,
  locale: t.ogLocale,
  hreflangBase: "",
});

export default function ChineseHomePage() {
  return <LocalizedLandingPage locale="zh" />;
}
