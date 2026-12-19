export const yw01Specs = [
  {
    title: "Measurement",
    rows: [
      ["Model", "YW01"],
      ["Product type", "Wrist pulse oximeter"],
      ["SpO₂ measurement range", "35–100%"],
      ["SpO₂ accuracy (Aᵣₘₛ)", "±2 percentage points at 70–100%; unspecified at 35–69%"],
      ["SpO₂ resolution", "1 percentage point"],
      ["Pulse rate range", "30–250 bpm"],
      ["Pulse rate accuracy", "±2 bpm"],
      ["Pulse rate resolution", "1 bpm"],
      ["Optical wavelengths", "Approx. 660 nm (red) and 905 nm (infrared)"],
    ],
  },
  {
    title: "Device & Connectivity",
    rows: [
      ["Display", "OLED"],
      ["Vibration", "Built into the main unit"],
      ["Wireless", "Bluetooth 5.3 BLE"],
      ["Local storage", "4 records, up to 15 hours per record"],
      ["Recording", "SpO₂ and pulse rate at 4-second intervals"],
      ["Mobile app", "YiMi Health"],
      ["Mobile app requirements", "Android 6.0 or later; iOS 16.0 or later"],
      ["Bluetooth modulation", "GFSK"],
      ["Bluetooth frequency", "2,402–2,480 MHz"],
      ["RF conducted power", "Up to 10 dBm"],
      ["Transmission distance", "Up to 10 m"],
    ],
  },
  {
    title: "Power, Protection & Environment",
    rows: [
      ["Battery", "Rechargeable Li-ion, 3.7 V DC, 300 mAh"],
      ["USB-C port", "External sensor connection or charging"],
      ["Charging input", "5 V DC, 1 A"],
      ["Operating time", "At least 16 hours with sensor connected, 4-second recording interval, Bluetooth off and display off"],
      ["Charging time", "2–3 hours"],
      ["Electrical safety", "Internally powered equipment. Type BF applied part."],
      ["Ingress protection", "IP22"],
      ["Operating mode", "Continuous operation"],
      ["Pollution degree", "2"],
      ["Operating humidity", "15–95% RH, non-condensing"],
      ["Operating pressure", "70–106 kPa"],
      ["Transport and storage temperature", "−20–60 °C"],
      ["Expected service life", "3 years"],
    ],
  },
] as const;

export const ys01Specs = [
  {
    title: "Product Identification",
    rows: [
      ["Model", "YS01"],
      ["Product type", "Infant foot-worn pulse oximeter"],
      ["Wearing position", "Foot"],
      ["Measurement", "SpO₂"],
    ],
  },
] as const;
