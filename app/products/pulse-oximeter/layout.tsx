import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Fingertip Pulse Oximeter Manufacturer | YimiLife";
const description = "Compare private-label fingertip pulse oximeters, optional Bluetooth configurations and model documents. Request an OEM quote from YimiLife.";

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
