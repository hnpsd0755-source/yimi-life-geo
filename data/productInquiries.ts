import { bloodPressureMonitorModels } from "./bloodPressureMonitorModels";
import { nebulizerModels } from "./nebulizerModels";

export const wearablePulseOximeterModels = ["YW01", "YS01"] as const;
export const clinicalThermometersCategory = "Clinical Thermometers";
export const wearableTemperaturePatchInterest = "Wearable Temperature Patch";

export const productInquiries = {
  "blood-pressure-monitor": {
    label: "Blood Pressure Monitor",
    interests: bloodPressureMonitorModels.map(({ model }) => model),
  },
  "wearable-temperature-patch": {
    label: clinicalThermometersCategory,
    interests: [wearableTemperaturePatchInterest],
  },
  nebulizers: {
    label: "Nebulizers",
    interests: nebulizerModels.map(({ id }) => id),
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
