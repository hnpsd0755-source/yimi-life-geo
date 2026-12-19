import type { Metadata } from "next";
import { ProductModelGrid, ProductTrail } from "@/components/products/ProductTemplates";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { clinicalThermometersCategory, clinicalThermometersHref, getThermometerDetailHref, thermometerModels } from "@/data/thermometerModels";

const heading = "Wearable Temperature Patches";
const title = `${heading} | YimiLife OEM/ODM`;
const description = "Compare YT101, YT102 and YT103 wearable temperature patches for continuous underarm temperature monitoring. Choose from compact, extended-probe and OLED models.";
const canonical = siteUrl(clinicalThermometersHref);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website" },
};

const purchasingFaq = [
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: "We confirm the MOQ for each model and project. Please tell us which model you need and whether you want a custom logo, housing color or packaging.",
  },
  {
    question: "What are the sample and production lead times?",
    answer: "We confirm sample and production lead times separately based on the model, order quantity and customization requirements. Please include your target delivery date in your inquiry.",
  },
  {
    question: "What are the differences between YT101, YT102 and YT103?",
    answer: (
      <>
        <div className="hidden sm:block [&_th:first-child]:w-1/5 [&_th:nth-child(2)]:w-3/10">
          <SpecificationTable
            title="Wearable temperature patch comparison"
            columns={["Model", "Design", "Key Benefits"]}
            rows={thermometerModels.map(({ model, design, benefits }) => ({
              key: model, label: model, values: [design, benefits],
            }))}
          />
        </div>
        <dl className="divide-y divide-line sm:hidden">
          {thermometerModels.map(({ model, design, benefits }) => (
            <div key={model} className="py-3 first:pt-0 last:pb-0">
              <dt className="font-medium text-ink"><strong>{model}</strong> · {design}</dt>
              <dd className="mt-1">{benefits}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    question: "How accurate are your wearable temperature patches?",
    answer: "For accuracy specifications, please tell us which model and temperature range you need to evaluate. We can then confirm the applicable accuracy limits and which test documents are available for review.",
  },
  {
    question: "Can YimiLife support local product registration under my own brand?",
    answer: "Please share your target market, model and registration checklist. We’ll review which documents and support we can provide for your private-label project and confirm any applicable fees.",
  },
  {
    question: "Are the temperature patches reusable?",
    answer: "Yes. The temperature monitoring device is reusable, and replacement adhesive patches can be purchased separately.",
  },
  {
    question: "What is the warranty period?",
    answer: <>The main unit and charging base are covered by a <strong>12-month warranty</strong> from the date of shipment. Adhesive patches and other consumables are excluded.</>,
  },
];

export default function ClinicalThermometersPage() {
  return (
    <ProductCategoryPage
      catalog={{
        section: "thermometer",
        items: thermometerModels.map(({ model }) => ({ name: model, href: getThermometerDetailHref(model) })),
      }}
      title={heading}
      description="Compare three wearable temperature patches for continuous underarm temperature monitoring."
      breadcrumbs={<ProductTrail current={clinicalThermometersCategory} />}
      modelsId="thermometer-models"
      modelCards={
        <ProductModelGrid models={thermometerModels.map(({ model, design, photos, firstReadingSeconds, standalone }) => ({
          model, image: photos[0].src, alt: photos[0].alt,
          description: <>
            <p>First stable reading · <strong className="text-ink">{firstReadingSeconds} s</strong></p>
            <p>Standalone use · <strong className="text-ink">{standalone ? "Yes" : "No"}</strong></p>
            <p className="mt-1 text-brand-800">{design}</p>
          </>,
          href: getThermometerDetailHref(model),
          quote: getProductInquiryHref("wearable-temperature-patch", model, "quote"),
        }))} />
      }
      specifications={
        <div className="[&_th:first-child]:w-1/4 max-sm:[&_th]:px-2 max-sm:[&_td]:px-2">
          <SpecificationTable
            title="Temperature patch specifications"
            columns={["Model", "Time to First Stable Reading", "Standalone Use"]}
            rows={thermometerModels.map(({ model, firstReadingSeconds, standalone }) => ({
              key: model, label: model, values: [firstReadingSeconds + " seconds", standalone ? "Yes" : "No"],
            }))}
            note={{ id: "standalone-note", text: "Standalone models measure and display temperature without a base unit or smartphone app." }}
          />
        </div>
      }
      faq={purchasingFaq}
    />
  );
}
