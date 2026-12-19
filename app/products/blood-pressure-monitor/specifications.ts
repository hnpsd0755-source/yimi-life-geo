export const cuffSizes = "22–32 cm or 22–36 cm";

export const specifications = [
  {
    title: "Measurement & Cuff",
    rows: [
      ["Models", "YP7101, YP7201, YP7202"],
      ["Measurement method", "Oscillometric"],
      ["Measurements", "Systolic and diastolic blood pressure, pulse rate"],
      ["Pressure range", "0–290 mmHg (0–38.7 kPa)"],
      ["Pressure accuracy", "±3 mmHg (±0.4 kPa)"],
      ["Pressure resolution", "1 mmHg (0.1 kPa)"],
      ["Pulse rate range", "40–199 bpm"],
      ["Pulse rate accuracy", "±5%"],
      ["Pulse rate resolution", "1 bpm"],
      ["Cuff pressure range", "0–290 mmHg (0–38.7 kPa)"],
      ["Cuff sizes", cuffSizes + " arm circumference"],
      ["Display", "Digital"],
      ["Memory", "2 users, 120 records per user"],
    ],
  },
  {
    title: "Power & Dimensions",
    rows: [
      ["Battery", "18650 lithium battery, 3.7 V DC, 1,200 mAh"],
      ["Charging input", "USB-C, 5 V DC, 1 A"],
      ["Operating time", "At least 15 days under normal use after a full charge"],
      ["Charging time", "Approx. 7 hours maximum"],
      ["Dimensions", "Approx. 138 × 102 × 61.5 mm"],
      ["Weight", "Approx. 340 g without cuff"],
      ["Software version", "V1.0"],
    ],
  },
  {
    title: "Safety & Environment",
    rows: [
      ["Electrical safety", "Internally powered equipment. Type BF applied part, without defibrillation protection."],
      ["Ingress protection", "IP22"],
      ["Operating mode", "Continuous operation"],
      ["Operating environment", "5–40 °C, 15–85% RH (non-condensing), 70–106 kPa"],
      ["Transport and storage", "−20–55 °C, 15–90% RH (non-condensing), 70–106 kPa"],
    ],
  },
] as const;
