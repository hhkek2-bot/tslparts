import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { DesignSamplesClient } from "@/components/DesignSamplesClient";

export const metadata = buildPageMetadata({
  title: "Design Samples (Review Preview)",
  description: "Bright, picture-first homepage design options for TSL Parts & Machinery.",
  path: "/design-samples/",
  noIndex: true,
});

export default function DesignSamplesPage() {
  return <DesignSamplesClient />;
}
