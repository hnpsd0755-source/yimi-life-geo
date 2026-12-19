import { SharedRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import type { Metadata } from "next";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { ProductModelGrid, ProductTrail } from "@/components/products/ProductTemplates";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { handheldDetailHref, handheldRuntimeConditions, handheldPulseOximeterModels, handheldPulseOximeterSpecifications } from "@/data/handheldPulseOximeters";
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
    <ProductCategoryPage
      catalog={{
        section: "handheld",
        items: handheldPulseOximeterModels.map(({ model }) => ({ name: model, href: handheldDetailHref(model) })),
      }}
      title="Handheld Pulse Oximeters"
      description="Compare two handheld displays for SpO₂ and pulse rate measurement with an external finger sensor."
      breadcrumbs={<ProductTrail category={{ title: "Pulse Oximeters", href: "/products/pulse-oximeter" }} current="Handheld" />}
      modelsId="handheld-models"
      modelCards={<>
        <ProductModelGrid models={handheldPulseOximeterModels.map(({ model, image, enclosure, display, batteryLife }) => ({
          model, image,
          alt: model + " handheld pulse oximeter with finger sensor",
          description: <>
            <p>{display} · {enclosure} housing</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 font-semibold text-brand-800">
              Battery runtime · {batteryLife}
              <a href="#runtime-conditions" className="inline-flex min-h-11 items-center text-xs underline underline-offset-4 sm:hidden">Test conditions</a>
            </p>
          </>,
          href: handheldDetailHref(model),
          quote: getPulseOximeterInquiryHref(model, "quote"),
        }))} />
        <p id="runtime-conditions" className="mt-3 scroll-mt-28 text-sm leading-6 text-copy">{handheldRuntimeConditions}</p>
      </>}
      specificationTitleId="handheld-spec-title"
      specificationId="handheld-specifications"
      specifications={<>
        <ProductSpecifications id="handheld-spec-table" title="Shared Specifications" paired groups={handheldPulseOximeterSpecifications} />
        <SharedRegulatoryLinks family="handheld" />
      </>}
      faq={[
        { question: "Which model has a TFT display?", answer: "YH02 has a 3.5-inch TFT display. YH01 has a 3.5-inch LED display." },
        { question: "How does the external sensor connect?", answer: "Both models use a DB9 connector. Include the required probe configuration when requesting a quote." },
      ]}
    />
  );
}
