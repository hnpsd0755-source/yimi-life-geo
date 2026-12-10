import Image from "next/image";
import Link from "next/link";
import { clinicalThermometersCategory, wearableTemperaturePatchInterest } from "@/data/productInquiries";

const categories = [
  {
    label: clinicalThermometersCategory,
    href: "/products/wearable-temperature-patch",
    detail: wearableTemperaturePatchInterest,
    image: { src: "/products/thermometers/yt101-thumbnail.webp", alt: "Panda-shaped wearable temperature patch" },
  },
  {
    label: "Nebulizers",
    href: "/products/nebulizers",
    detail: "YN10 Series Compressor Nebulizers",
    image: { src: "/products/nebulizers/setup.webp", alt: "Nebulizer with air tubing and a medication cup" },
  },
  {
    label: "SpO₂ Modules",
    href: "/products/monitoring-modules#spo2-module",
    detail: "Module integration with your device",
    image: { src: "/oem-odm/customization/odm-module-integration.webp", alt: "Illustration of a sensor module board and host display" },
  },
];

export function AdditionalProductLinks() {
  return (
    <ul role="list" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {categories.map(({ label, href, detail, image }) => (
        <li key={href} className="min-w-0">
          <Link
            href={href}
            aria-label={label}
            className="group flex h-full min-h-24 items-center gap-3 rounded-xl border border-line bg-white px-3 py-2 transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:gap-4 sm:px-4"
          >
            <span className="relative block size-16 shrink-0 overflow-hidden rounded-lg bg-canvas sm:size-20">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 80px, 64px" className="object-contain mix-blend-multiply" />
            </span>
            <span className="min-w-0 grow">
              <span className="block text-sm leading-5 font-semibold text-ink group-hover:text-brand-800 sm:text-base">{label}</span>
              <span className="mt-1 block text-sm leading-5 text-copy">{detail}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-brand-800">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
