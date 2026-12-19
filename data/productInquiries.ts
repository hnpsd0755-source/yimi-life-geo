import { bloodPressureMonitorModels } from "./bloodPressureMonitorModels";
import { nebulizerModels } from "./nebulizerModels";
import { spo2Modules, spo2ModulesCategory } from "./spo2Modules";
import { clinicalThermometersCategory, thermometerModels } from "./thermometerModels";

export { clinicalThermometersCategory } from "./thermometerModels";

export const wearablePulseOximeterModels = ["YW01", "YS01"] as const;
export const wearableTemperaturePatchInterest = "Wearable Temperature Patch";

export const productInquiries = {
  "blood-pressure-monitor": {
    label: "Blood Pressure Monitor",
    interests: bloodPressureMonitorModels.map(({ model }) => model),
  },
  "wearable-temperature-patch": {
    label: clinicalThermometersCategory,
    interests: [wearableTemperaturePatchInterest, ...thermometerModels.map(({ model }) => model)],
  },
  nebulizers: {
    label: "Nebulizers",
    interests: nebulizerModels.map(({ id }) => id),
  },
  "monitoring-modules": {
    label: spo2ModulesCategory,
    interests: spo2Modules.map(({ title }) => title),
  },
};

type ProductKey = keyof typeof productInquiries | "pulse-oximeter";

const odmDeviceScope = "Housing design, UI and Bluetooth.";

export const odmProductFamilies = [
  { product: "pulse-oximeter", label: "Fingertip Pulse Oximeters", scope: odmDeviceScope },
  { product: "monitoring-modules", label: spo2ModulesCategory, scope: "Hardware, software and communication protocols tailored to your requirements." },
  { product: "wearable-temperature-patch", label: clinicalThermometersCategory, scope: odmDeviceScope },
  { product: "blood-pressure-monitor", label: "Blood Pressure Monitors", scope: odmDeviceScope },
] as const satisfies readonly { product: ProductKey; label: string; scope: string }[];

export function getProductInquiryHref(product: ProductKey, interest?: string, request?: "documents" | "module-documents" | "odm" | "sample" | "quote", color?: string) {
  const query = new URLSearchParams({ product });
  if (interest) query.set("interest", interest);
  if (request) query.set("request", request);
  if (color) query.set("color", color);
  return `/contact?${query}#project-inquiry`;
}

export function findProductInquiry(product: string, interest?: string | string[]) {
  if (Object.hasOwn(productInquiries, product)) {
    const { label, interests } = productInquiries[product as keyof typeof productInquiries];
    const selectedInterest = interests.find((item) => item === interest) ?? (
      product === "monitoring-modules"
        ? spo2Modules.find(({ model, previousTitle }) => interest === model || interest === previousTitle)?.title
        : undefined
    );

    return { label, selectedInterest };
  }
}
