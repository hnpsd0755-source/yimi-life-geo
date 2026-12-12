import { specifications } from "./specifications";
import { SharedSpecificationAnchor } from "./SharedSpecificationAnchor";
import { siteOrigin, siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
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
  { question: "What is shared across YP7101, YP7201 and YP7202?", answer: "All three use the published upper-arm specification, including oscillometric measurement, USB-C charging and two user profiles with 120 records each. The model cards show the front-panel differences." },
  { question: "Which cuff sizes can we specify?", answer: "The shared specification lists 22–32 cm and 22–36 cm arm circumferences. Include the cuff size when you request a sample or quote." },
  { question: "Which documentation applies to these models?", answer: "China Class II registration 粤械注准20262070786 lists YP7101, YP7201 and YP7202. Request the applicable documentation for your model, brand and destination market." },
  { question: "What should we include in a private-label quote request?", answer: "Include the model, cuff size, market, quantity and any logo, gift box, instructions or label requirements so we can confirm the scope and timing." },
];

export default function BloodPressureMonitorProductPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductCategoryPage
        title="Upper-Arm Blood Pressure Monitors"
        description="Three upper-arm models for private-label projects, with two cuff sizes and a shared technical specification."
        modelsId="bp-platforms"
        modelCards={
          <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {bloodPressureMonitorModels.map(({ model, detail, image }) => (
              <ProductCard
                key={model}
                title={model}
                description={detail}
                heading="h2"
                image={{ src: image, alt: model + " upper-arm blood pressure monitor", sizes: "(min-width: 1280px) 390px, (min-width: 768px) 33vw, calc(100vw - 48px)" }}
                href={getBloodPressureMonitorDetailHref(model)}
                linkLabel="View Details"
                linkAriaLabel={"View details for " + model}
                imageLinkLabel={"Open " + model + " product details"}
                inquiry={{ href: getProductInquiryHref("blood-pressure-monitor", model), label: "Request a Quote", ariaLabel: "Request a quote for " + model }}
              />
            ))}
          </div>
        }
        specifications={
          <>
            <ProductSpecifications
              id="bp-specification"
              title="Full Specification for YP7101, YP7201 and YP7202"
              groups={specifications}
              aliases={["spec-yp7101-upper-arm-bp", "spec-yp7201-upper-arm-bp", "spec-yp7202-upper-arm-bp"]}
            />
            <SharedSpecificationAnchor />
          </>
        }
        privateLabel={{
          description: "Discuss product logo, packaging, labels and instructions for use. Select the cuff size when specifying your order.",
          links: [{ label: "OEM Customization", href: "/oem-odm#existing-model-oem" }],
        }}
        documents={{
          description: "Check the listed models and documentation for your destination market.",
          links: [
            { label: "China Registration", href: "/manufacturing-quality#china-blood-pressure-documentation" },
            { label: "EU MDR Certificate Attachment", href: "/manufacturing-quality#eu-mdr-documentation" },
          ],
        }}
        faq={purchasingFaq}
      />
    </>
  );
}
