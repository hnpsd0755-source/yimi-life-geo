import type { NextConfig } from "next";
import { isPublicSite, productionOrigin } from "./data/siteUrl";

// Only exact legacy paths. Two old category names were swapped on the original site.
const legacyPathsByDestination: Record<string, string[]> = {
  "/#products": ["/products"],
  "/products/fingertip-pulse-oximeter": ["/fingertip-pulse-oximeter", "/new-pulse-oximeter"],
  "/products/fingertip-pulse-oximeter#pulse-oximeter-models": [
    "/led-oximeter",
    "/oled-oximeter",
    "/tft-oximeter",
  ],
  "/products/pediatric-pulse-oximeter": [
    "/new-pulse-oximeter/38",
    "/new-pulse-oximeter/children-kid-oximeter",
  ],
  "/products/handheld-pulse-oximeter": [
    "/blood-pressure-monitor",
    "/blood-pressure-monitor/42",
    "/blood-pressure-monitor/handheld-pulse-oximeter",
  ],
  "/products/blood-pressure-monitor": [
    "/handheld-oximeter",
    "/handheld-oximeter/43",
    "/handheld-oximeter/44",
    "/handheld-oximeter/45",
    "/handheld-oximeter/46",
    "/handheld-oximeter/arm-blood-pressure-monitor",
    "/handheld-oximeter/automatic-blood-pressure-monitor",
    "/handheld-oximeter/blood-pressure-monitor",
    "/handheld-oximeter/digital-blood-pressure-monitor",
  ],
  "/products/nebulizers": [
    "/compressor-nebulizer",
    "/compressor-nebulizer/47",
    "/compressor-nebulizer/48",
    "/compressor-nebulizer/blood-glucose-meter",
    "/compressor-nebulizer/ds-6-blood-glucose-meter",
  ],
  "/about": ["/company-profile"],
  "/about#manufacturing-facility": ["/our-factory"],
  "/about#team": ["/our-team"],
  "/manufacturing-quality#credential-documents": ["/certificate"],
  "/oem-odm#customization-levels": ["/customization"],
  "/contact": ["/contact-us"],
  "/resources": ["/blog", "/industry-knowledge"],
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(legacyPathsByDestination).flatMap(([destination, paths]) =>
      paths.map((source) => ({ source, destination, statusCode: 301 })),
    );
  },
  async headers() {
    return [
      {
        source: "/:path*",
        // Protect alternate hosts even when they serve the public build.
        missing: isPublicSite
          ? [{ type: "host", value: new URL(productionOrigin).hostname.replaceAll(".", "\\.") }]
          : [],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },
};

export default nextConfig;
