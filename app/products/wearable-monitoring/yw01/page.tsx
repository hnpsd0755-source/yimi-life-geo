import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { yw01Specs } from "../specifications";

const title = "YW01 Wrist Pulse Oximeter | YimiLife";
const description = "Review the YimiLife YW01 wrist pulse oximeter with an external finger sensor, OLED display and Bluetooth 5.3 BLE. See specifications and OEM/ODM inquiry options.";
const url = "/products/wearable-monitoring/yw01";
const image = "/products/wearable/yw01.webp";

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
        <Link href={getProductInquiryHref("wearable-monitoring", "YW01")} className="button-primary">Ask About YW01</Link>
        <Link href="/products/wearable-monitoring#lineup" className="button-secondary">Compare Wearable Products</Link>
      </ProductPageHero>
      <section className="site-section-compact site-container" aria-labelledby="specification-title">
        <h2 id="specification-title" className="mb-4 text-3xl font-semibold tracking-tight">Product Specifications</h2>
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
