export const fingertipSpecificationsHref = "/products/fingertip-pulse-oximeter#fingertip-specifications";

// Shared fingertip specifications from the V3 product parameter workbook.
export const fingertipTechnicalSpecifications = [
  ["SpO₂ measurement range", "35–100%"],
  ["SpO₂ accuracy", "±2% at 70–100%; not specified at 35–69%"],
  ["Pulse rate range", "30–250 bpm"],
  ["Pulse rate accuracy", "±3 bpm"],
  ["Pulse rate resolution", "1 bpm"],
  ["Data update period", "Less than 30 seconds"],
  ["Power supply", "2 × AAA 1.5 V alkaline batteries"],
  ["Weight", "Approx. 35 g without batteries"],
  ["Ingress protection", "IP22"],
  ["Electrical safety", "Internally powered equipment; Type BF applied part without defibrillation protection"],
  ["Operating environment", "10–40 °C; 15–95% RH; 70–106 kPa"],
  ["Storage environment", "−20 to 60 °C; 10–95% RH; 50–107.4 kPa"],
  ["Red light", "Approx. 660 nm, 9–13 mW"],
  ["Infrared light", "Approx. 905 nm, 3–6 mW"],
] as const;

export const fingertipDimensions = [
  [["YM01 Prime", "YM01 Neo", "YM01C Lite", "YM02 Pro"], "57 × 30 × 31 mm"],
  [["YM03 Chic"], "62 × 34 × 35 mm"],
  [["YM04 Male"], "63 × 36 × 37 mm"],
  [["YM06 Child"], "54 × 32 × 31 mm"],
] as const;
