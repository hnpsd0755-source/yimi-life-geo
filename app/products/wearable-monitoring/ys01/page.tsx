import type { Metadata } from "next";
import { siteUrl } from "@/data/siteUrl";
import { ys01Specs } from "../specifications";
import { WearableProductDetail } from "../WearableProductDetail";

const title = "YS01 Infant Pulse Oximeter";
const description = "The YimiLife YS01 is a foot-worn infant pulse oximeter for SpO₂ measurement. Request specifications and documentation for your target market.";
const canonical = siteUrl("/products/wearable-monitoring/ys01");

export const metadata: Metadata = {
  title: `${title} | YimiLife`,
  description,
  alternates: { canonical },
  openGraph: { title: `${title} | YimiLife`, description, url: canonical, type: "website" },
};

export default function YS01DetailPage() {
  return (
    <WearableProductDetail
      model="YS01"
      title={title}
      description="The YS01 is worn on an infant’s foot to measure oxygen saturation (SpO₂)."
      specifications={ys01Specs}
    />
  );
}
