export const handheldPulseOximeterInterest = "Handheld Pulse Oximeters";

export const handheldPulseOximeterModels = [
  { model: "YH01", display: "3.5-inch LED", enclosure: "Black", batteryLife: "Approx. 30 hours", image: "/products/Pulse_oxmeter_1203/YH01/yh01-with-sensor-v01.png" },
  { model: "YH02", display: "3.5-inch TFT", enclosure: "White", batteryLife: "Approx. 15 hours", image: "/products/Pulse_oxmeter_1203/YH02/yh02-with-sensor-v01.png" },
] as const;

export const handheldPulseOximeterSpecifications = [
  {
    title: "Measurement & Sensor",
    rows: [
      ["Measurements", "SpO₂ and pulse rate"],
      ["SpO₂ measurement range", "35–100%"],
      ["Pulse rate range", "30–250 bpm"],
      ["Sensor connection", "External SpO₂ sensor via DB9"],
    ],
  },
  {
    title: "Power & Enclosure",
    rows: [
      ["Battery supply", "Four 1.5 V AA batteries"],
      ["Dimensions (W × H × D)", "70 × 150 × 30 mm"],
      ["Ingress protection", "IPX2"],
    ],
  },
] as const;
