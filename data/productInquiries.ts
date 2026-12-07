import { bloodPressureMonitorModels } from "./bloodPressureMonitorModels";

export const productInquiries = {
  "blood-pressure-monitor": {
    label: "Blood Pressure Monitor",
    interests: bloodPressureMonitorModels.map(({ model }) => model),
  },
  "wearable-monitoring": {
    label: "Wearable Monitoring Devices",
    interests: ["YW01", "YS01", "Wearable Temperature Patch"],
  },
  nebulizers: {
    label: "Nebulizers",
    interests: [],
  },
  "monitoring-modules": {
    label: "SpO₂ & Blood Pressure Modules",
    interests: ["SpO₂ Module", "Blood Pressure Module"],
  },
};

type ProductKey = keyof typeof productInquiries;

export function getProductInquiryHref(product: ProductKey, interest?: string) {
  const query = new URLSearchParams({ product });
  if (interest) query.set("interest", interest);
  return `/contact?${query}#project-inquiry`;
}

export function findProductInquiry(product: string) {
  if (Object.hasOwn(productInquiries, product)) {
    return productInquiries[product as ProductKey];
  }
}
