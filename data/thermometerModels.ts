export const clinicalThermometersCategory = "Clinical Thermometers";
export const clinicalThermometersHref = "/products/thermometers";

export const thermometerModels = [
  {
    model: "YT101",
    type: "Wearable Temperature Patch",
    description: "A compact, panda-shaped wearable thermometer.",
    photos: [
      { label: "Front", src: "/products/thermometers/yt101-front.webp", alt: "YT101 wearable temperature patch with a panda-shaped housing, front view" },
      { label: "Angled", src: "/products/thermometers/yt101-angle.webp", alt: "YT101 panda-shaped temperature patch, angled view" },
      { label: "Back", src: "/products/thermometers/yt101-back.webp", alt: "Back of the YT101 temperature patch showing its contact surface" },
    ],
  },
  {
    model: "YT102",
    type: "Wearable Temperature Patch",
    description: "A wearable thermometer with an extended probe and a cat motif.",
    photos: [
      { label: "Front", src: "/products/thermometers/yt102-front.webp", alt: "YT102 wearable temperature patch with an extended probe and mint-green cat motif" },
      { label: "Back", src: "/products/thermometers/yt102-back.webp", alt: "Back of the YT102 wearable temperature patch showing the contact at the tip" },
      { label: "With Backing", src: "/products/thermometers/yt102-backing.webp", alt: "YT102 wearable temperature patch shown with a white backing" },
    ],
  },
] as const;

export function getThermometerDetailHref(model: string) {
  return `${clinicalThermometersHref}/${model.toLowerCase()}`;
}
