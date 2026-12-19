import { CollectionSchema } from "@/components/products/CatalogSchema";
import Image from "next/image";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductTrail } from "@/components/products/ProductTemplates";
import { handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { wearablePulseOximeterModels } from "@/data/productInquiries";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { pulseOximeterModels } from "@/data/pulseOximeterModels";
import { LegacyFingertipLinks } from "./LegacyFingertipLinks";

const families = [
  {
    type: "Fingertip",
    description: "Finger clips for adults and children.",
    href: "/products/fingertip-pulse-oximeter",
    image: pulseOximeterImages.YM403,
    count: pulseOximeterModels.length,
    example: "YM403",
  },
  {
    type: "Handheld",
    description: "Wired finger probe with an LED or TFT display.",
    href: "/products/handheld-pulse-oximeter",
    image: handheldPulseOximeterModels[0].image,
    count: handheldPulseOximeterModels.length,
    example: "YH01",
  },
  {
    type: "Wearable",
    description: "Wrist unit with a finger probe or an infant foot sensor.",
    href: "/products/wearable-monitoring",
    image: "/products/wearable/yw01-wrist-oximeter-with-probe.webp",
    count: wearablePulseOximeterModels.length,
    example: "YW01",
  },
];

const questions = [
  { question: "Where can I compare display and Bluetooth options?", answer: "Open Fingertip Pulse Oximeters and use the Model Finder to filter by display, Bluetooth and sound. The handheld and wearable pages list the options for each model." },
  { question: "Where can I find the pediatric finger clips?", answer: "Choose Fingertip Pulse Oximeters, then select Child to compare YM601 and YM603. Check the intended user and market documentation for your selected model." },
  { question: "How do I request documents for a specific market?", answer: "Select your model and share the destination market, intended use and configuration with us so we can identify the relevant documents." },
];

export default function PulseOximeterProductPage() {
  return (
    <main className="bg-white text-ink">
      <CollectionSchema
        section="pulse" name="Pulse Oximeters" description="Explore fingertip, handheld and wearable pulse oximeters for your brand."
        items={families.map(({ type, href }) => ({ name: type + " Pulse Oximeters", href }))}
      />
      <LegacyFingertipLinks />
      <section className="site-container pt-2 pb-8 sm:pt-4 sm:pb-12" aria-labelledby="pulse-oximeter-title">
        <ProductTrail current="Pulse Oximeters" />
        <h1 id="pulse-oximeter-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl lg:mt-6">Pulse Oximeters</h1>
        <p className="mt-3 leading-7 text-pretty text-copy">Explore fingertip, handheld and wearable pulse oximeters for your brand.</p>
        <nav aria-label="Pulse oximeter product types" className="site-card-grid mt-5 sm:mt-6 md:grid-cols-3">
          {families.map(({ type, href, image, description, count, example }) => (
            <Link
              key={type}
              id={type === "Handheld" ? "handheld-section" : undefined}
              href={href}
              className="group grid min-w-0 scroll-mt-28 grid-cols-[30%_1fr] overflow-hidden rounded-xl border border-line transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600 md:flex md:flex-col"
            >
              <div className="relative min-h-32 bg-canvas md:aspect-[4/3] md:border-b md:border-line">
                <Image src={image} alt={example + " " + type.toLowerCase() + " pulse oximeter"} fill sizes="(min-width: 1280px) 392px, 32vw" className="object-contain p-2 mix-blend-multiply md:p-4" />
              </div>
              <div className="flex grow flex-col p-3 sm:p-5">
                <div className="flex flex-col items-start gap-1">
                  <h2 className="text-lg font-semibold tracking-tight group-hover:text-brand-800 lg:text-xl xl:text-2xl">{type}<span className="max-sm:sr-only"> Pulse Oximeters</span></h2>
                  <span className="text-sm font-semibold text-brand-700">{count} models</span>
                </div>
                <p className="mt-2 text-sm leading-5 text-copy sm:leading-6">{description}</p>
                <span className="text-link mt-auto gap-2 pt-2 group-hover:underline">Explore Models <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </nav>
      </section>
      <section className="border-y border-line bg-canvas py-8 sm:py-12" aria-labelledby="type-comparison">
        <div className="site-container">
          <h2 id="type-comparison" className="mb-5 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Which Pulse Oximeter Fits Your Project?</h2>
          <nav aria-label="Find a pulse oximeter by use" className="divide-y divide-line border-y border-line">
            {[
              ["Filter finger clips by display", "Model Finder", "/products/fingertip-pulse-oximeter#pulse-oximeter-models"],
              ["Choose a finger clip for children", "YM601 & YM603", "/products/pediatric-pulse-oximeter"],
              ["Use a separate handheld display", "YH01 & YH02", "/products/handheld-pulse-oximeter"],
              ["Wear the display on the wrist", "YW01", "/products/wearable-monitoring/yw01"],
              ["Use a foot sensor for an infant", "YS01", "/products/wearable-monitoring/ys01"],
            ].map(([use, label, href]) => (
              <Link key={href} href={href} className="group flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-sm sm:text-base">
                <span>{use}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-brand-800 underline-offset-4 group-hover:underline">{label} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="site-container site-card-grid pt-8 md:grid-cols-2 lg:pt-12">
        <CapabilityCard as="section" heading="h2" title="OEM/ODM Customization" description="Review branding, packaging and development options for your project.">
          <Link href="/oem-odm" className="text-link underline">Explore OEM/ODM Services</Link>
        </CapabilityCard>
        <CapabilityCard as="section" heading="h2" title="Model Documents" description="Check which documents apply to your model and destination market.">
          <Link href="/manufacturing-quality#documents-by-model" className="text-link underline">Find Documents by Model</Link>
        </CapabilityCard>
      </div>
      <ProcurementFaq items={questions} />
    </main>
  );
}
