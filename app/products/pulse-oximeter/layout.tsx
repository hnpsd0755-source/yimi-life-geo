import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Pulse Oximeters | Fingertip, Handheld & Wearable | YimiLife";
const description = "Compare fingertip, handheld and wearable pulse oximeters from YimiLife. Explore models, sensor designs and OEM/ODM options for your market.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: siteUrl("/products/pulse-oximeter"),
  },
  openGraph: {
    title,
    description,
    url: siteUrl("/products/pulse-oximeter"),
    siteName: "YimiLife",
    type: "website",
  },
};

export default function PulseOximeterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
