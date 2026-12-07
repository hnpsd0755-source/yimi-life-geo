import type { MetadataRoute } from "next";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getPulseOximeterDetailHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { getBuyingGuideHref, pulseOximeterBuyingGuides } from "@/data/pulseOximeterBuyingGuides";

import { siteUrl } from "@/data/siteUrl";

type SitemapRoute = {
  path: string;
  priority: number;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
};

const routes: SitemapRoute[] = [
  {
    path: "",
    priority: 1.0,
    changeFrequency: "weekly",
  },
  {
    path: "/products/pulse-oximeter",
    priority: 0.95,
    changeFrequency: "monthly",
  },
  {
    path: "/products/blood-pressure-monitor",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/products/wearable-monitoring",
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    path: "/products/nebulizers",
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    path: "/products/monitoring-modules",
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    path: "/oem-odm",
    priority: 0.95,
    changeFrequency: "monthly",
  },
  {
    path: "/manufacturing-quality",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/technology",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/about",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/contact",
    priority: 0.9,
    changeFrequency: "monthly",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((route) => ({
      url: siteUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...pulseOximeterModels.map(({ model }) => ({
      url: siteUrl(getPulseOximeterDetailHref(model)),
    })),
    ...bloodPressureMonitorModels.map(({ model }) => ({
      url: siteUrl(getBloodPressureMonitorDetailHref(model)),
    })),
    ...pulseOximeterBuyingGuides.map(({ slug }) => ({
      url: siteUrl(getBuyingGuideHref(slug)),
    })),
    ...[
      "/products",
      "/products/pediatric-pulse-oximeter",
      "/products/handheld-pulse-oximeter",
      "/products/wearable-monitoring/yw01",
      "/products/wearable-monitoring/ys01",
      "/products/wearable-temperature-patch",
      "/technology/low-perfusion-spo2",
      "/technology/motion-artifact-rejection",
      "/technology/skin-tone-fairness",
      "/resources",
    ].map((path) => ({ url: siteUrl(path) })),
  ];
}
