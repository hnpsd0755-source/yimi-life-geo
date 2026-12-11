import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { spo2ModulesCategory } from "@/data/spo2Modules";

const categories = [
  {
    label: "Nebulizers",
    href: "/products/nebulizers",
    detail: "YN10 Series Compressor Nebulizers",
    image: { src: "/products/nebulizers/setup.webp", alt: "Nebulizer with air tubing and a medication cup" },
  },
  {
    label: spo2ModulesCategory,
    href: "/products/monitoring-modules",
    detail: "Module integration with your device",
    image: { src: "/oem-odm/customization/odm-module-integration.webp", alt: "Illustration of a sensor module board and host display" },
  },
];

export function AdditionalProductLinks() {
  return (
    <ul role="list" className="mt-5 grid gap-3 sm:grid-cols-2 lg:gap-5">
      {categories.map(({ label, href, detail, image }) => (
        <li key={href} className="min-w-0">
          <CompactLinkCard title={label} description={detail} href={href} image={image} />
        </li>
      ))}
    </ul>
  );
}
