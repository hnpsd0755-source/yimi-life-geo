import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = "https://www.yimilife.com/products/wearable-monitoring";
const title = "Wearable Monitoring Devices | YimiLife OEM/ODM";
const description = "Explore the YW01 wrist pulse oximeter and wearable temperature patch for OEM/ODM projects. View YW01 specifications and request product information.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const yw01Specs = [
  {
    title: "Measurement",
    rows: [
      ["Model", "YW01"],
      ["Product type", "Wrist pulse oximeter"],
      ["SpO₂ measurement range", "35–100%"],
      ["SpO₂ accuracy (Aᵣₘₛ)", "±2 percentage points at 70–100%; unspecified at 35–69%"],
      ["SpO₂ resolution", "1 percentage point"],
      ["Pulse rate range", "30–250 bpm"],
      ["Pulse rate accuracy", "±2 bpm"],
      ["Pulse rate resolution", "1 bpm"],
      ["Optical wavelengths", "Approx. 660 nm (red) and 905 nm (infrared)"],
      ["Optical output", "Red 9–13 mW; infrared 3–7 mW"],
    ],
  },
  {
    title: "Device & Connectivity",
    rows: [
      ["Display", "OLED"],
      ["Main unit weight", "21 g"],
      ["Vibration", "Built into the main unit"],
      ["Wireless", "Bluetooth 5.3 BLE"],
      ["Local storage", "4 records, up to 15 hours per record"],
      ["Mobile app requirements", "Android 6.0 or later; iOS 16.0 or later"],
      ["Bluetooth modulation", "GFSK"],
      ["Bluetooth frequency", "2,402–2,480 MHz"],
      ["RF conducted power", "Up to 10 dBm"],
      ["Transmission distance", "Up to 10 m"],
    ],
  },
  {
    title: "Power, Protection & Environment",
    rows: [
      ["Battery", "Rechargeable Li-ion, 3.7 V DC, 300 mAh"],
      ["Charging input", "5 V DC, 1 A"],
      ["Operating time", "At least 16 hours with sensor connected, 4-second recording interval, Bluetooth off and display off"],
      ["Charging time", "2–3 hours"],
      ["Electrical safety", "Internally powered equipment. Type BF applied part."],
      ["Ingress protection", "IP22"],
      ["Operating mode", "Continuous operation"],
      ["Pollution degree", "2"],
      ["Operating environment", "5–40 °C, 15–95% RH (non-condensing), 70–106 kPa"],
      ["Transport and storage", "−20–60 °C, 10–95% RH (non-condensing), 50–106 kPa"],
      ["Expected service life", "3 years"],
    ],
  },
] as const;

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.yimilife.com" },
    { "@type": "ListItem", position: 2, name: "Wearable Monitoring Devices", item: canonical },
  ],
};

export default function WearableMonitoringPage() {
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductPageHero
        title="Wearable Monitoring Devices"
        description="Explore YW01 wrist pulse oximetry and the wearable temperature patch for OEM/ODM projects."
        image={{ src: "/products/wearable/yw01.webp", alt: "YW01 wrist pulse oximeter with its external finger sensor" }}
      >
        <a href="#lineup" className="button-primary">Explore Devices</a>
        <Link href={getProductInquiryHref("wearable-monitoring")} className="button-secondary">Discuss a Project</Link>
      </ProductPageHero>

      <section id="lineup" className="site-section-compact site-container scroll-mt-24" aria-labelledby="wearable-lineup-title">
        <h2 id="wearable-lineup-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Wearable Products</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-[1.2fr_0.8fr] lg:gap-5">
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
              <a href="#spec-yw01-wrist-pulse-oximeter" className="button-secondary">View Specification</a>
              <Link href={getProductInquiryHref("wearable-monitoring", "YW01")} className="button-primary">Ask About YW01</Link>
            </div>
          </article>

          <article id="temperature-patch" className="flex scroll-mt-28 flex-col items-start rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6">
            <h3 className="text-2xl font-semibold tracking-tight">Wearable Temperature Patch</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-copy">Ask about the wearable format and product information for your intended use and market.</p>
            <Link
              href={getProductInquiryHref("wearable-monitoring", "Wearable Temperature Patch")}
              className="button-secondary mt-5"
            >
              Ask About Temperature Patch
            </Link>
          </article>
        </div>
      </section>

      <section id="configuration" className="site-section-compact scroll-mt-24 border-y border-line bg-canvas" aria-labelledby="yw01-spec-title">
        <div className="site-container grid gap-5">
          <h2 id="yw01-spec-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">YW01 Specifications</h2>
          <ProductSpecifications id="spec-yw01-wrist-pulse-oximeter" title="Full YW01 Specification" groups={yw01Specs} />
        </div>
      </section>

      <section id="cta" className="scroll-mt-24 bg-brand-50">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-7">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Discuss a Wearable Monitoring Project</h2>
          <Link href={getProductInquiryHref("wearable-monitoring")} className="button-primary">Start an Inquiry</Link>
        </div>
      </section>
    </main>
  );
}
