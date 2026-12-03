import { specifications } from "./specifications";
import { siteOrigin, siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = siteUrl("/products/blood-pressure-monitor");
const title = "Blood Pressure Monitor Manufacturer | YimiLife OEM/ODM";
const description = "Compare YimiLife upper-arm blood pressure monitors YP7101, YP7201 and YP7202, review shared specifications and discuss private-label orders.";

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
    { "@type": "ListItem", position: 2, name: "Blood Pressure Monitors", item: canonical },
  ],
};

const purchasingFaq = [
  { question: "What is shared across YP7101, YP7201 and YP7202?", answer: "All three use the published upper-arm specification, including oscillometric measurement, USB-C charging and two user profiles with 120 records each. The model comparison shows the front-panel differences." },
  { question: "Which cuff sizes can we specify?", answer: "The shared specification lists 22–32 cm and 22–36 cm arm circumferences. Include the cuff size when you request a sample or quote." },
  { question: "Which documentation applies to these models?", answer: "China Class II registration 粤械注准20262070786 lists YP7101, YP7201 and YP7202. Request the applicable documentation for your model, brand and destination market." },
  { question: "What should we include in a private-label quote request?", answer: "Include the model, cuff size, market, quantity and any logo, gift box, instructions or label requirements so we can confirm the scope and timing." },
];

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
        <div className="mt-5">
          <ProductComparisonTable
            title="Upper-arm blood pressure monitor comparison"
            columns={["Model", "Front panel", "More information"]}
            rows={bloodPressureMonitorModels.map(({ model, detail, image }) => ({
              key: model,
              label: (
                <Link href={getBloodPressureMonitorDetailHref(model)} className="inline-flex flex-col items-start gap-1 text-brand-800 underline underline-offset-4 sm:flex-row sm:items-center sm:gap-4">
                  <Image src={image} alt={model + " upper-arm blood pressure monitor"} width={120} height={80} className="h-auto w-20 rounded-md bg-white object-contain sm:w-28" />
                  {model}
                </Link>
              ),
              values: [detail, <Link key={model} href={getProductInquiryHref("blood-pressure-monitor", model)} className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4">Ask About {model}</Link>],
            }))}
          />
        </div>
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
          <Link href="/oem-odm#existing-model-oem" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM Customization</Link>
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
          <Link href="/manufacturing-quality#eu-mdr-documentation" className="ml-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View EU MDR Certificate Attachment</Link>
        </div>
      </section>

      <ProcurementFaq items={purchasingFaq} />

      <section className="border-t border-brand-100 bg-brand-50">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-7">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Discuss a Blood Pressure Monitor Order</h2>
          <Link href={getProductInquiryHref("blood-pressure-monitor")} className="button-primary">Request a Quote</Link>
        </div>
      </section>
    </main>
  );
}
