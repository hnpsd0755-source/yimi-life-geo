import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/ProductCard";
import Link from "next/link";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { handheldPulseOximeterInterest, handheldPulseOximeterModels, handheldPulseOximeterSpecifications } from "@/data/handheldPulseOximeters";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { siteUrl } from "@/data/siteUrl";

const title = "Handheld Pulse Oximeters YH01 & YH02 | YimiLife";
const description = "Compare YimiLife YH01 LED and YH02 TFT handheld pulse oximeters, external sensor connections, power specifications and model documentation.";
const canonical = siteUrl("/products/handheld-pulse-oximeter");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [handheldPulseOximeterModels[1].image] },
};

export default function HandheldPulseOximeterPage() {
  return (
    <main className="bg-white text-ink">
      <section className="border-b border-line bg-canvas">
        <div className="site-container py-9 sm:py-12">
          <Link href="/products/pulse-oximeter" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            Fingertip Pulse Oximeters
          </Link>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Handheld Pulse Oximeters</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
            Compare YH01 and YH02 for your project. Both measure SpO₂ and pulse rate with an external sensor, with a choice of LED or TFT display.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={getPulseOximeterInquiryHref(handheldPulseOximeterInterest)} className="button-primary">Inquire About Handheld Models</Link>
            <a href="#handheld-specifications" className="button-secondary">View Specifications</a>
          </div>
        </div>
      </section>

      <section className="site-container py-8 sm:py-10" aria-labelledby="handheld-models">
        <h2 id="handheld-models" className="text-2xl font-semibold tracking-tight sm:text-3xl">Compare YH01 and YH02</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {handheldPulseOximeterModels.map(({ model, display, enclosure, batteryLife, image }) => (
            <ProductCard
              key={model}
              title={model}
              heading="h3"
              image={{ src: image, alt: `${model} ${enclosure.toLowerCase()} handheld pulse oximeter with its external finger sensor`, sizes: "(min-width: 1280px) 600px, (min-width: 640px) 45vw, 90vw" }}
              inquiry={{ href: getPulseOximeterInquiryHref(model), label: `Inquire About ${model}`, primary: true }}
            >
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-copy">Display</dt><dd className="mt-1 font-semibold">{display}</dd></div>
                <div><dt className="text-copy">Battery runtime</dt><dd className="mt-1 font-semibold">{batteryLife}</dd></div>
              </dl>
            </ProductCard>
          ))}
        </div>
        <p className="mt-3 text-sm leading-6 text-copy">
          Runtime conditions were fully charged new batteries at 25 °C, continuous SpO₂ measurement, minimum backlight and sound off.
        </p>
      </section>

      <section id="handheld-specifications" className="scroll-mt-28 border-y border-line bg-canvas" aria-labelledby="handheld-spec-title">
        <div className="site-container py-8 sm:py-10">
          <h2 id="handheld-spec-title" className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">Shared Product Specifications</h2>
          <ProductSpecifications id="handheld-spec-table" title="YH01 and YH02 Specifications" groups={handheldPulseOximeterSpecifications} expanded />
        </div>
      </section>

      <section className="site-container py-8 sm:py-10" aria-labelledby="handheld-market">
        <h2 id="handheld-market" className="text-2xl font-semibold tracking-tight">Model Documents &amp; Project Review</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-copy">
          The Guangdong registration certificate lists YH01 and YH02. Include your target market, selected model and sensor requirements in your inquiry so we can review the relevant documents and configuration.
        </p>
        <div className="flex flex-wrap gap-x-6">
          <Link href="/manufacturing-quality#china-handheld-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View China Registration</Link>
          <Link href="/oem-odm#existing-model-oem" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM Customization</Link>
        </div>
      </section>
    </main>
  );
}
