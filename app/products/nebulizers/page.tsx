import type { Metadata } from "next";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationDisclosure } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { NebulizerProductCards } from "./NebulizerProductCards";
import { NebulizerSpecifications } from "./NebulizerSpecifications";

const canonical = siteUrl("/products/nebulizers");
const title = "YN10 Series Compressor Nebulizers | YimiLife";
const description = "Explore YimiLife YN10 compressor nebulizers, product photos, power options and shared aerosol specifications.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const purchasingFaq = [
  { question: "What is the difference between Design A and Design B?", answer: "The two designs have different housings and dimensions. Both use the shared YN10 device and aerosol specifications." },
  { question: "How do we select the power supply?", answer: "Choose a model ending in 01A or 01B for AC 220 V / 50 Hz, or 02A or 02B for AC 120 V / 60 Hz. The last letter identifies the housing design." },
  { question: "What is included with the compressor?", answer: "The standard set includes the SJIV-B nebulizer kit, five air filters and a user manual. The kit includes tubing, a medication cup, two masks and a mouthpiece." },
  { question: "What information should we include in a private-label inquiry?", answer: "Share the selected model number, destination market, order quantity and your branding or packaging requirements for review." },
];

export default function NebulizersPage() {
  return (
    <ProductCategoryPage
      title="YN10 Series Compressor Nebulizers"
      description="Two housing designs, each available in two power configurations."
      modelsId="nebulizer-designs"
      modelCards={<NebulizerProductCards />}
      specificationId="nebulizer-specifications"
      specifications={
        <SpecificationDisclosure title="Full Specifications & Standard Accessories">
          <NebulizerSpecifications embedded />
        </SpecificationDisclosure>
      }
      privateLabel={{
        description: "Share the YN10 model number and any logo, packaging, label or instructions-for-use requirements to confirm the private-label scope.",
        links: [{ label: "OEM Customization", href: "/oem-odm#existing-model-oem" }],
      }}
      documents={{
        description: "Request the applicable model documents for your power configuration and destination market.",
        links: [{ label: "Request YN10 Model Documents", href: getProductInquiryHref("nebulizers") }],
      }}
      faq={purchasingFaq}
    />
  );
}
