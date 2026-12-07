import { yw01Specs } from "./specifications";
import { siteOrigin, siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = siteUrl("/products/wearable-monitoring");
const title = "Wearable Monitoring Devices | YimiLife OEM/ODM";
const description = "Explore YimiLife wearable monitoring products for OEM/ODM projects, including the YW01 wrist pulse oximeter, YS01 infant foot-worn pulse oximeter and wearable temperature patch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin },
    { "@type": "ListItem", position: 2, name: "Wearable Monitoring Devices", item: canonical },
  ],
};

const purchasingFaq = [
  { question: "What does the YW01 measure?", answer: "The YW01 uses an external finger sensor to measure SpO₂ and pulse rate. The wrist unit has an OLED display, local storage and Bluetooth 5.3 BLE." },
  { question: "What is the difference between the YW01 and the temperature patch?", answer: "The YW01 is a wrist pulse oximeter for SpO₂ and pulse rate. The wearable temperature patch is a separate product for temperature monitoring. Request its specifications for your intended use." },
  { question: "Can we review wearable system integration and market documents?", answer: "Share the model, intended use, data needs and destination market. Bluetooth data scope, integration deliverables and applicable model documents are reviewed for the project." },
];

export default function WearableMonitoringPage() {
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductPageHero
        title="Wearable Monitoring Devices"
        description="Explore YW01 wrist and YS01 infant foot-worn pulse oximeters, plus the wearable temperature patch."
        image={{ src: "/products/wearable/yw01-silicone-sensor.webp", alt: "YW01 wrist pulse oximeter with its external finger sensor" }}
      >
        <a href="#lineup" className="button-primary">Explore Devices</a>
        <Link href={getProductInquiryHref("wearable-monitoring")} className="button-secondary">Discuss a Project</Link>
      </ProductPageHero>

      <section id="lineup" className="site-section-compact site-container scroll-mt-24" aria-labelledby="wearable-pulse-oximeters">
        <h2 id="wearable-pulse-oximeters" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Wearable Pulse Oximeters</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-5">
          <article id="yw01" className="scroll-mt-28 rounded-xl border border-line p-5 sm:p-6">
            <h3 className="text-2xl font-semibold tracking-tight">YW01 Wrist Pulse Oximeter</h3>
            <p className="mt-2 text-sm leading-6 text-copy">Wrist-worn SpO₂ and pulse rate monitoring with an external finger sensor.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-copy">Wireless</dt>
                <dd className="mt-1 text-sm font-semibold">Bluetooth 5.3 BLE</dd>
              </div>
              <div>
                <dt className="text-sm text-copy">Display</dt>
                <dd className="mt-1 text-sm font-semibold">OLED</dd>
              </div>
              <div>
                <dt className="text-sm text-copy">Battery</dt>
                <dd className="mt-1 text-sm font-semibold">300 mAh</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/products/wearable-monitoring/yw01" className="button-secondary">View YW01 Details</Link>
              <Link href={getProductInquiryHref("wearable-monitoring", "YW01")} className="button-primary">Request a YW01 Quote</Link>
            </div>
          </article>

          <article id="ys01" className="flex scroll-mt-28 flex-col items-start rounded-xl border border-line p-5 sm:p-6">
            <h3 className="text-2xl font-semibold tracking-tight">YS01 Infant Foot-Worn Pulse Oximeter</h3>
            <p className="mt-2 text-sm leading-6 text-copy">Request model specifications and documentation for your target market.</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-5">
              <Link href="/products/wearable-monitoring/ys01" className="button-secondary">View YS01 Details</Link>
              <Link href={getProductInquiryHref("wearable-monitoring", "YS01")} className="button-primary">Ask About YS01</Link>
            </div>
          </article>
        </div>

        <div className="mt-5">
          <ProductComparisonTable
            title="Wearable pulse oximeter comparison"
            columns={["Product", "Measurement", "Format"]}
            rows={[
              { key: "yw01", label: <Link href="/products/wearable-monitoring/yw01" className="text-brand-800 underline underline-offset-4">YW01</Link>, values: ["SpO₂ and pulse rate", "Wrist unit with external finger sensor"] },
              { key: "ys01", label: <Link href="/products/wearable-monitoring/ys01" className="text-brand-800 underline underline-offset-4">YS01</Link>, values: ["SpO₂", "Infant foot-worn unit"] },
            ]}
          />
        </div>
      </section>

      <section id="temperature-patch" className="site-container scroll-mt-28 pb-8 sm:pb-12" aria-labelledby="temperature-patch-title">
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6">
          <h2 id="temperature-patch-title" className="text-2xl font-semibold tracking-tight">Wearable Temperature Patch</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-copy">Ask about product information for your intended use and market.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/products/wearable-temperature-patch" className="button-secondary">View Product Details</Link>
            <Link href={getProductInquiryHref("wearable-monitoring", "Wearable Temperature Patch")} className="button-primary">Ask About Temperature Patch</Link>
          </div>
        </div>
      </section>

      <section id="configuration" className="site-section-compact scroll-mt-24 border-y border-line bg-canvas" aria-labelledby="yw01-spec-title">
        <div className="site-container grid gap-5">
          <h2 id="yw01-spec-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">YW01 Specifications</h2>
          <ProductSpecifications id="spec-yw01-wrist-pulse-oximeter" title="Full YW01 Specification" groups={yw01Specs} />
        </div>
      </section>

      <section className="site-section-compact site-container" aria-labelledby="wearable-engineering-title">
        <h2 id="wearable-engineering-title" className="text-2xl font-semibold tracking-tight">Wearable Signal &amp; Integration Design</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-copy">The YW01 positions its optical sensor on the finger while the display and Bluetooth connection sit on the wrist. For integration, review sensor placement, recording needs and the data your system needs to receive.</p>
        <div className="flex flex-wrap gap-x-5">
          <Link href="/technology#wearable-applications" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">PulseMatrix™ and Wearable Applications</Link>
          <Link href="/oem-odm#bluetooth-sdk" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Software &amp; Connectivity</Link>
        </div>
        <p className="mt-3 text-sm font-medium text-ink">SpO₂ engineering topics</p>
        <div className="flex flex-wrap gap-x-5 text-sm text-brand-800 underline underline-offset-4">
          <Link href="/technology/low-perfusion-spo2" className="inline-flex min-h-11 items-center">Low Perfusion</Link>
          <Link href="/technology/motion-artifact-rejection" className="inline-flex min-h-11 items-center">Motion Conditions</Link>
          <Link href="/technology/skin-tone-fairness" className="inline-flex min-h-11 items-center">Diverse Skin Pigmentation</Link>
        </div>
      </section>

      <ProcurementFaq items={purchasingFaq} />

      <section id="cta" className="scroll-mt-24 bg-brand-50">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-7">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Discuss a Wearable Monitoring Project</h2>
          <Link href={getProductInquiryHref("wearable-monitoring")} className="button-primary">Start an Inquiry</Link>
        </div>
      </section>
    </main>
  );
}
