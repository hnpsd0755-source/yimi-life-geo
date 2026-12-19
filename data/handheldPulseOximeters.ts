export const handheldPulseOximeterInterest = "Handheld Pulse Oximeters";

export const handheldPulseOximeterModels = [
  { model: "YH01", display: "3.5-inch LED", enclosure: "Black", batteryLife: "Approx. 30 hours", image: "/products/Pulse_oxmeter_1203/YH01/yh01-with-sensor-v01.png" },
  { model: "YH02", display: "3.5-inch TFT", enclosure: "White", batteryLife: "Approx. 15 hours", image: "/products/Pulse_oxmeter_1203/YH02/yh02-with-sensor-v01.png" },
] as const;

// 产品参数.xlsx, 手持血氧仪, rows 2–45. Runtime and display vary by model.
export const handheldPulseOximeterSpecifications = [
  {
    title: "Measurement",
    rows: [
      ["SpO₂ range", "35–100%"],
      ["SpO₂ resolution", "1 percentage point"],
      ["Pulse rate range", "30–250 bpm"],
      ["Pulse rate resolution", "1 bpm"],
      ["Pulse rate accuracy", "±3 bpm"],
      ["Perfusion index (PI)", "0.5–20%"],
      ["Data update interval", "< 30 seconds"],
    ],
  },
  {
    title: "SpO₂ Accuracy & Optical Sensor",
    rows: [
      ["RS201, RS202 and SS201", "±2% at 70–100% SpO₂"],
      ["SS102", "±3% at 70–100% SpO₂"],
      ["Below 70% SpO₂", "Accuracy not specified"],
      ["Red light", "650–667 nm, optical output < 13 mW"],
      ["Infrared light", "885–915 nm, optical output < 6 mW"],
      ["Optical radiation", "Exempt group (GB/T 20145-2006)"],
    ],
  },
  {
    title: "Dimensions & Hardware",
    rows: [
      ["Dimensions (W × H × D)", "70 × 150 × 30 mm"],
      ["Weight", "< 500 g, fully configured with batteries"],
      ["Sensor connection", "1 × DB9 port for an external SpO₂ sensor"],
      ["Indicator", "1 yellow indicator"],
      ["Speaker", "1"],
    ],
  },
  {
    title: "Power & Operation",
    rows: [
      ["Battery supply", "4 × 1.5 V AA batteries"],
      ["Low-battery indication", "On-screen warning at 2.35 V ± 0.1 V"],
      ["Shutdown delay", "Up to 10 minutes after the first low-battery warning"],
      ["Operating mode", "Continuous operation"],
    ],
  },
] as const;

export const handheldRuntimeConditions = "Runtime was measured with fully charged new batteries at 25 °C, continuous SpO₂ measurement, minimum backlight and sound off.";

export function handheldDetailHref(model: string) {
  return "/products/handheld-pulse-oximeter/" + model.toLowerCase();
}
