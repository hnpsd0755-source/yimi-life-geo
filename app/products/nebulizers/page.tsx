import type { Metadata } from "next";
import Link from "next/link";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { ProductTrail } from "@/components/products/ProductTemplates";
import { getNebulizerDetailHref, nebulizerDesigns, nebulizerModels, nebulizerPowerOptions } from "@/data/nebulizerModels";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { NebulizerProductCards } from "./NebulizerProductCards";
import { NebulizerSpecifications } from "./NebulizerSpecifications";

const canonical = siteUrl("/products/nebulizers");
const title = "Compressor Nebulizer Manufacturer | YimiLife OEM";
const description = "Explore YimiLife YN10 series compressor nebulizers with two housing designs, 120 V and 220 V power options, customizable accessories and private labeling.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const purchasingFaq = [
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: "The MOQ depends on the model, power supply and customization requirements. Share your estimated quantity and any branding or packaging requirements so we can confirm the MOQ for your order.",
  },
  {
    question: "What are the sample and production lead times?",
    answer: (
      <div className="space-y-3">
        <SpecificationTable
          title="Sample and production lead times for YN10 nebulizers"
          columns={["Order Type", "Lead Time"]}
          rows={[
            { key: "sample", label: "Standard samples", values: [<><strong>3 working days</strong> after we confirm your sample request</>] },
            { key: "custom-sample", label: "Customized samples", values: ["Confirmed based on customization requirements"] },
            { key: "bulk", label: "Standard bulk orders", values: [<><strong>21 working days</strong> after receipt of advance payment</>] },
            { key: "oem", label: "OEM orders", values: ["Confirmed based on project requirements"] },
          ]}
        />
        <p>Lead times exclude shipping. Please contact us to confirm availability for rush orders.</p>
      </div>
    ),
  },
  {
    question: "How do I choose the right YN10 model?",
    answer: (
      <div className="space-y-3 [&_tbody_tr]:align-middle [&_td]:py-0 max-sm:[&_th]:px-1 max-sm:[&_td]:px-1 max-[360px]:[&_table]:text-xs max-[360px]:[&_a]:text-xs">
        <p>Design A and Design B differ in housing shape and dimensions. Both share the same nebulization performance and core technical specifications.</p>
        <p>Match the power supply to your market, then select the model number to request a quote.</p>
        <SpecificationTable
          title="YN10 models by power supply and housing design"
          columns={["Power Supply", ...nebulizerDesigns.map(({ label }) => label)]}
          rows={nebulizerPowerOptions.map(({ code, label }) => ({
            key: code,
            label: label.replace(" Hz", "\u00a0Hz"),
            values: nebulizerModels.filter(({ power }) => power.code === code).map(({ id }) => (
              <Link key={id} href={getProductInquiryHref("nebulizers", id, "quote")} aria-label={`Request a quote for ${id}`} className="text-link whitespace-nowrap underline">
                {id}
              </Link>
            )),
          }))}
        />
      </div>
    ),
  },
  {
    question: "Can you supply the right power plug for my market?",
    answer: "Please tell us your destination country, required plug type and power supply. We’ll confirm which plug options are available for your selected model.",
  },
  {
    question: "Can YimiLife support local product registration under my own brand?",
    answer: "Share your target market, model number and registration checklist. We’ll review which documents and registration support we can provide for your private-label project.",
  },
  {
    question: "Can I customize the accessory kit or order replacement accessories separately?",
    answer: "Yes. You can customize the accessory kit and order replacement accessories separately. Please specify the items and quantities you need, such as masks, tubing, medication cups or air filters.",
  },
  {
    question: "What is the warranty period?",
    answer: <>Both designs carry a <strong>12-month warranty</strong> on the main unit from the date of shipment. Consumables such as masks, tubing, medication cups and air filters are excluded.</>,
  },
];

export default function NebulizersPage() {
  return (
    <ProductCategoryPage
      catalog={{
        section: "nebulizer",
        items: nebulizerDesigns.map(({ slug, label }) => ({ name: "YN10 " + label, href: getNebulizerDetailHref(slug) })),
      }}
      title="YN10 Series Compressor Nebulizers"
      description="Two housing designs, each available in two power configurations."
      breadcrumbs={<ProductTrail current="Nebulizers" />}
      modelsId="nebulizer-designs"
      modelCards={<NebulizerProductCards />}
      specificationId="nebulizer-specifications"
      specifications={<NebulizerSpecifications />}
      faq={purchasingFaq}
    />
  );
}
