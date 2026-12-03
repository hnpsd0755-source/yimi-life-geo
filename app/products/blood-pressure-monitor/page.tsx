import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { bloodPressureMonitorModels } from "@/data/bloodPressureMonitorModels";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = "https://www.yimilife.com/products/blood-pressure-monitor";
const title = "Blood Pressure Monitor Manufacturer | YimiLife OEM/ODM";
const description = "Compare YimiLife upper-arm blood pressure monitors YP7101, YP7201 and YP7202, review shared specifications and discuss private-label orders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const specifications = [
  {
    title: "Measurement & Cuff",
    rows: [
      ["Models", "YP7101, YP7201, YP7202"],
      ["Measurement method", "Oscillometric"],
      ["Measurements", "Systolic and diastolic blood pressure, pulse rate"],
      ["Pressure range", "0–290 mmHg (0–38.7 kPa)"],
      ["Pressure accuracy", "±3 mmHg (±0.4 kPa)"],
      ["Pressure resolution", "1 mmHg (0.1 kPa)"],
      ["Pulse rate range", "40–199 bpm"],
      ["Pulse rate accuracy", "±5%"],
      ["Pulse rate resolution", "1 bpm"],
      ["Cuff pressure range", "0–290 mmHg (0–38.7 kPa)"],
      ["Cuff sizes", "22–32 cm or 22–36 cm arm circumference"],
      ["Display", "Digital"],
      ["Memory", "2 users, 120 records per user"],
    ],
  },
  {
    title: "Power & Dimensions",
    rows: [
      ["Battery", "18650 lithium battery, 3.7 V DC, 1,200 mAh"],
      ["Charging input", "USB-C, 5 V DC, 1 A"],
      ["Operating time", "At least 15 days under normal use after a full charge"],
      ["Charging time", "Approx. 7 hours maximum"],
      ["Dimensions", "Approx. 138 × 102 × 61.5 mm"],
      ["Weight", "Approx. 340 g without cuff"],
      ["Software version", "V1.0"],
    ],
  },
  {
    title: "Safety & Environment",
    rows: [
      ["Electrical safety", "Internally powered equipment. Type BF applied part, without defibrillation protection."],
      ["Ingress protection", "IP22"],
      ["Operating mode", "Continuous operation"],
      ["Operating environment", "5–40 °C, 15–85% RH (non-condensing), 70–106 kPa"],
      ["Transport and storage", "−20–55 °C, 15–90% RH (non-condensing), 70–106 kPa"],
    ],
  },
] as const;

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.yimilife.com" },
    { "@type": "ListItem", position: 2, name: "Blood Pressure Monitors", item: canonical },
  ],
};

export default function BloodPressureMonitorProductPage() {
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductPageHero
        title="Upper-Arm Blood Pressure Monitors"
        description="Three upper-arm models for private-label projects, with two cuff sizes and a shared technical specification."
        image={{ src: "/products/blood-pressure/yp7202.webp", alt: "YimiLife YP7202 upper-arm blood pressure monitor" }}
      >
        <a href="#bp-platforms" className="button-primary">Compare Models</a>
        <Link href={getProductInquiryHref("blood-pressure-monitor")} className="button-secondary">Request a Quote</Link>
      </ProductPageHero>

      <section id="bp-platforms" className="site-section-compact site-container scroll-mt-24" aria-labelledby="bp-models-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2 id="bp-models-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Compare Models</h2>
          <a href="#bp-specification" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            View Shared Specification
          </a>
        </div>
        <ul role="list" className="mt-5 grid gap-4 sm:grid-cols-3 lg:gap-5">
          {bloodPressureMonitorModels.map(({ model, detail, image }) => (
            <li key={model} className="flex h-full min-w-0 overflow-hidden rounded-xl border border-line sm:flex-col">
              <div className="relative w-28 shrink-0 bg-canvas sm:aspect-[16/10] sm:w-full">
                <Image
                  src={image}
                  alt={model + " upper-arm blood pressure monitor"}
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 640px) 32vw, 112px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
                <h3 className="text-xl font-semibold tracking-tight">{model}</h3>
                <p className="mt-1 text-sm leading-5 text-copy">{detail}</p>
                <Link
                  href={getProductInquiryHref("blood-pressure-monitor", model)}
                  className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-semibold text-brand-800 underline-offset-4 hover:underline"
                >
                  Ask About {model}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-section-compact border-y border-line bg-canvas" aria-labelledby="bp-spec-title">
        <div className="site-container grid gap-5">
          <h2 id="bp-spec-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Specifications</h2>
          <dl className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-white p-4 sm:grid-cols-4 sm:p-5">
            <div>
              <dt className="text-sm text-copy">Cuff Sizes</dt>
              <dd className="mt-1 text-sm font-semibold">22–32 or 22–36 cm</dd>
            </div>
            <div>
              <dt className="text-sm text-copy">Memory</dt>
              <dd className="mt-1 text-sm font-semibold">120 records per user</dd>
            </div>
            <div>
              <dt className="text-sm text-copy">Power</dt>
              <dd className="mt-1 text-sm font-semibold">1,200 mAh, USB-C</dd>
            </div>
            <div>
              <dt className="text-sm text-copy">Protection</dt>
              <dd className="mt-1 text-sm font-semibold">IP22</dd>
            </div>
          </dl>
          <ProductSpecifications
            id="bp-specification"
            title="Full Specification for YP7101, YP7201 and YP7202"
            groups={specifications}
            aliases={["spec-yp7101-upper-arm-bp", "spec-yp7201-upper-arm-bp", "spec-yp7202-upper-arm-bp"]}
          />
        </div>
      </section>

      <section className="site-section-compact site-container grid gap-5 md:grid-cols-2" aria-label="Blood pressure monitor procurement">
        <div className="rounded-xl border border-line p-5 sm:p-6">
          <h2 className="text-xl font-semibold tracking-tight">Private-Label Options</h2>
          <p className="mt-2 text-sm leading-6 text-copy">Discuss cuff size, product logo, packaging, labels and instructions for use.</p>
        </div>
        <div className="rounded-xl border border-line p-5 sm:p-6">
          <h2 className="text-xl font-semibold tracking-tight">Model Documentation</h2>
          <p className="mt-2 text-sm leading-6 text-copy">China registration covers YP7101, YP7201 and YP7202. Ask about the documentation for your target market.</p>
          <Link
            href="/manufacturing-quality#china-blood-pressure-documentation"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline-offset-4 hover:underline"
          >
            View China Registration
          </Link>
        </div>
      </section>

      <section className="border-t border-brand-100 bg-brand-50">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-7">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Discuss a Blood Pressure Monitor Order</h2>
          <Link href={getProductInquiryHref("blood-pressure-monitor")} className="button-primary">Request a Quote</Link>
        </div>
      </section>
    </main>
  );
}
