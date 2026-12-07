import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { yw01Specs } from "../specifications";

const title = "YW01 Wrist Pulse Oximeter | YimiLife";
const description = "Review the YimiLife YW01 wrist pulse oximeter with an external finger sensor, OLED display and Bluetooth 5.3 BLE. See specifications and OEM/ODM inquiry options.";
const url = "/products/wearable-monitoring/yw01";
const image = "/products/wearable/yw01-silicone-sensor.webp";

const fingerSensorPhotos = [
  { name: "Silicone sleeve sensor", image, alt: "YW01 wrist unit with a silicone sleeve finger sensor" },
  { name: "Wrap finger sensor", image: "/products/wearable/yw01-wrap-sensor.webp", alt: "YW01 wrist unit with a wrap-style finger sensor and fastening band" },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [image] },
};

export default function YW01DetailPage() {
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title="YW01 Wrist Pulse Oximeter"
        description="Wrist-worn SpO₂ and pulse rate monitoring with an external finger sensor, an OLED display and Bluetooth 5.3 BLE."
        image={{ src: image, alt: "YimiLife YW01 wrist pulse oximeter and external finger sensor" }}
      >
        <Link href={getProductInquiryHref("wearable-monitoring", "YW01")} className="button-primary">Request a YW01 Quote</Link>
        <a href="#specification-title" className="button-secondary">View Specifications</a>
        <Link href="/products/wearable-monitoring#wearable-pulse-oximeters" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Wearable Pulse Oximeters</Link>
      </ProductPageHero>
      <section className="site-section-compact site-container" aria-labelledby="yw01-sensors">
        <h2 id="yw01-sensors" className="text-3xl font-semibold tracking-tight">External Finger Sensor Designs</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-copy">The wrist unit connects to an external finger sensor through its USB-C port. Confirm the sensor type and what comes with the unit when requesting a quote.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {fingerSensorPhotos.map(({ name, image, alt }) => (
            <figure key={name} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="relative aspect-[16/10] bg-canvas">
                <Image src={image} alt={alt} fill sizes="(min-width: 1280px) 590px, (min-width: 640px) 45vw, 90vw" className="object-contain p-2 mix-blend-multiply" />
              </div>
              <figcaption className="px-4 py-3 text-sm font-semibold">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="border-y border-line bg-canvas" aria-labelledby="yw01-records">
        <div className="site-container grid gap-4 py-7 sm:grid-cols-2 sm:gap-8">
          <div>
            <h2 id="yw01-records" className="text-xl font-semibold tracking-tight">On-Device Recording</h2>
            <p className="mt-2 text-sm leading-6 text-copy">Stores up to four SpO₂ and pulse rate recordings, up to 15 hours per recording at 4-second intervals.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Bluetooth App Sync</h2>
            <p className="mt-2 text-sm leading-6 text-copy">Sync recorded data to the YiMi Health app over Bluetooth 5.3 BLE. The app supports iOS 16.0 or later and Android 6.0 or later.</p>
          </div>
        </div>
      </section>
      <section className="site-section-compact site-container" aria-labelledby="specification-title">
        <h2 id="specification-title" className="mb-4 scroll-mt-28 text-3xl font-semibold tracking-tight">Product Specifications</h2>
        <ProductSpecifications id="technical-specifications" title="YW01 Specification" groups={yw01Specs} expanded />
      </section>
      <section className="border-y border-line bg-canvas" aria-labelledby="model-documents">
        <div className="site-container py-7">
          <h2 id="model-documents" className="text-xl font-semibold tracking-tight">Model Documentation &amp; Integration</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-copy">Request YW01 documentation for your intended use and destination market. Include any Bluetooth data and system integration requirements in your inquiry.</p>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/manufacturing-quality#model-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Document Library</Link>
            <Link href="/oem-odm#bluetooth-sdk" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View ODM Connectivity</Link>
            <Link href="/technology#wearable-applications" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Explore Wearable Engineering</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
