import React from "react";
import { localizedContent } from "@/data/translations";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedMachinesPage } from "@/components/LocalizedMachinesPage";

const t = localizedContent.zh;

export const metadata = buildPageMetadata({
  title: t.machinesMeta.title,
  description: t.machinesMeta.description,
  path: t.machinesPath,
  locale: t.ogLocale,
  hreflangBase: "used-mini-excavators",
});

export default function ChineseMachinesPage() {
  return <LocalizedMachinesPage locale="zh" />;
}
