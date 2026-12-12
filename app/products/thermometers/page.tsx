import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { clinicalThermometersCategory, clinicalThermometersHref, getThermometerDetailHref, thermometerModels } from "@/data/thermometerModels";

const title = "Clinical Thermometers | YimiLife OEM/ODM";
const description = "Compare YimiLife wearable temperature patches YT101 and YT102 and request model information for your OEM/ODM project.";
const canonical = siteUrl(clinicalThermometersHref);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website" },
};

const purchasingFaq = [
  { question: "What is the difference between YT101 and YT102?", answer: "YT101 has a compact, panda-shaped housing. YT102 has an extended probe and a cat motif." },
  { question: "How do I obtain technical specifications?", answer: "Request the specification sheet for YT101 or YT102. Include your destination market and any documentation you need for evaluation." },
  { question: "How do I start a private-label thermometer project?", answer: "Share the model, destination market, estimated quantity and branding requirements so we can review the available options." },
];

export default function ClinicalThermometersPage() {
  return (
    <ProductCategoryPage
      title={clinicalThermometersCategory}
      description="Compare two wearable temperature patches for OEM/ODM projects."
      modelsId="thermometer-models"
      modelCards={
        <div className="grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
          {thermometerModels.map(({ model, description: modelDescription, photos }) => (
            <ProductCard
              key={model}
              title={model}
              description={modelDescription}
              heading="h2"
              image={{ src: photos[0].src, alt: photos[0].alt, sizes: "(min-width: 1100px) 502px, (min-width: 640px) 46vw, calc(100vw - 48px)" }}
              href={getThermometerDetailHref(model)}
              linkLabel="View Details"
              linkAriaLabel={"View details for " + model}
              imageLinkLabel={"Open " + model + " product details"}
              inquiry={{ href: getProductInquiryHref("wearable-temperature-patch", model), label: "Request Information", ariaLabel: "Request information for " + model }}
            />
          ))}
        </div>
      }
      specifications={
        <SpecificationTable title="Thermometer Configurations" rows={[
          { key: "format", label: "Product format", values: ["Wearable temperature patch"] },
          { key: "yt101", label: "YT101 design", values: ["Compact housing"] },
          { key: "yt102", label: "YT102 design", values: ["Extended probe"] },
        ]} />
      }
      privateLabel={{
        description: "Share your model, destination market, estimated order quantity and branding needs to review the available private-label options.",
        links: [{ label: "OEM Customization", href: "/oem-odm#existing-model-oem" }],
      }}
      documents={{
        description: "Request the model specification sheet and applicable documents for your destination market.",
        links: thermometerModels.map(({ model }) => ({
          label: "Request " + model + " documents",
          href: getProductInquiryHref("wearable-temperature-patch", model),
        })),
      }}
      faq={purchasingFaq}
    />
  );
}
