export const nebulizerPowerOptions = [
  { code: "01", label: "AC 220 V / 50 Hz" },
  { code: "02", label: "AC 120 V / 60 Hz" },
] as const;

export const nebulizerDesigns = [
  {
    code: "A",
    slug: "yn10-a",
    label: "Design A",
    dimensions: "170 × 142 × 106 mm",
    image: {
      src: "/products/nebulizers/yn10-a-main.webp",
      alt: "YN10 Design A compressor nebulizer, three-quarter view",
    },
    side: {
      src: "/products/nebulizers/yn10-a-side.webp",
      alt: "Side view of the YN10 Design A compressor nebulizer",
    },
    setup: {
      src: "/products/nebulizers/yn10-a-setup.webp",
      alt: "YN10 Design A compressor nebulizer with tubing and medication cup",
    },
    underside: {
      src: "/products/nebulizers/yn10-a-underside.webp",
      alt: "Underside of the YN10 Design A compressor nebulizer",
    },
  },
  {
    code: "B",
    slug: "yn10-b",
    label: "Design B",
    dimensions: "170 × 148 × 109 mm",
    image: {
      src: "/products/nebulizers/yn10-b-main.webp",
      alt: "YN10 Design B compressor nebulizer with a gray lower housing",
    },
    side: {
      src: "/products/nebulizers/yn10-b-side.webp",
      alt: "Side view of the YN10 Design B compressor nebulizer",
    },
    setup: {
      src: "/products/nebulizers/yn10-b-setup.webp",
      alt: "YN10 Design B compressor nebulizer with tubing and medication cup",
    },
    underside: {
      src: "/products/nebulizers/yn10-b-underside.webp",
      alt: "Underside of the YN10 Design B compressor nebulizer",
    },
  },
] as const;

export function getNebulizerDetailHref(slug: string) {
  return `/products/nebulizers/${slug}`;
}

export const nebulizerModels = nebulizerDesigns.flatMap((design) =>
  nebulizerPowerOptions.map((power) => ({
    id: `YN10-${power.code}${design.code}`,
    design,
    power,
  })),
);
