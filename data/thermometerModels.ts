export const clinicalThermometersCategory = "Clinical Thermometers";
export const clinicalThermometersHref = "/products/thermometers";

function colorView(model: "YT102" | "YT103", label: string) {
  const color = label.toLowerCase();
  return {
    label,
    group: "Colors" as const,
    src: `/products/thermometers/${model.toLowerCase()}-front-back-${color.replaceAll(" ", "-")}.webp`,
    alt: `Front and back of the ${model} temperature patch with a ${color} faceplate`,
  };
}

const sensorDetail = {
  label: "Probe tip",
  src: "/products/thermometers/temperature-patch-sensor-tip-detail.webp",
  alt: "Close-up of the temperature sensor at the tip of the extended probe",
};

export const thermometerModels = [
  {
    model: "YT101",
    type: "Wearable Temperature Patch",
    description: "A compact, lightweight patch designed for comfortable wear.",
    design: "Compact housing",
    motif: "Panda",
    firstReadingSeconds: 180,
    benefits: "Small, lightweight and comfortable to wear.",
    standalone: false,
    photos: [
      { label: "Front", src: "/products/thermometers/yt101-front.webp", alt: "YT101 wearable temperature patch with a panda-shaped housing, front view" },
      { label: "Angled", src: "/products/thermometers/yt101-angle.webp", alt: "YT101 panda-shaped temperature patch, angled view" },
      { label: "Contact surface", src: "/products/thermometers/yt101-back.webp", alt: "Back of the YT101 temperature patch showing its contact surface" },
    ],
  },
  {
    model: "YT102",
    type: "Wearable Temperature Patch",
    description: "An extended probe for faster readings and easier handling during spot checks.",
    design: "Extended probe",
    motif: null,
    firstReadingSeconds: 60,
    benefits: "Improved Bluetooth connectivity during underarm measurement, faster readings and easier handling for spot checks.",
    standalone: false,
    photos: [
      colorView("YT102", "Navy blue"),
      colorView("YT102", "Champagne"),
      colorView("YT102", "Pink"),
      colorView("YT102", "Black"),
      sensorDetail,
    ],
  },
  {
    model: "YT103",
    type: "Wearable Temperature Patch",
    description: "An extended probe and a 0.69-inch OLED display for standalone readings.",
    design: "Extended probe with 0.69-inch OLED display",
    motif: null,
    firstReadingSeconds: 60,
    benefits: "Measures and displays temperature independently, without a base unit or smartphone app.",
    standalone: true,
    photos: [
      colorView("YT103", "Sage green"),
      colorView("YT103", "Navy blue"),
      colorView("YT103", "Champagne"),
      colorView("YT103", "Pink"),
      colorView("YT103", "Black"),
      { label: "Back", src: "/products/thermometers/yt103-back.webp", alt: "Back of YT103 showing the charging contacts and sensor tip" },
      sensorDetail,
    ],
  },
] as const;

export function getThermometerDetailHref(model: string) {
  return `${clinicalThermometersHref}/${model.toLowerCase()}`;
}
