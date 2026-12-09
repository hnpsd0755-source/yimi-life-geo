export const nebulizerPowerOptions = [
  { code: "01", label: "AC 220 V / 50 Hz" },
  { code: "02", label: "AC 120 V / 60 Hz" },
] as const;

export const nebulizerDesigns = [
  {
    code: "A",
    label: "Design A",
    dimensions: "170 × 142 × 106 mm",
    image: {
      src: "/products/nebulizers/device.webp",
      alt: "YN10 Design A compressor nebulizer, front and side view",
    },
  },
  {
    code: "B",
    label: "Design B2",
    dimensions: "170 × 148 × 109 mm",
    image: null,
  },
] as const;

export const nebulizerModels = nebulizerDesigns.flatMap((design) =>
  nebulizerPowerOptions.map((power) => ({
    id: `YN10-${power.code}${design.code}`,
    design,
    power,
  })),
);
