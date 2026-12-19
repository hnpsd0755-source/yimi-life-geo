import { SharedRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import { specifications } from "./specifications";
import { SharedSpecificationAnchor } from "./SharedSpecificationAnchor";
import { siteOrigin, siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductModelGrid, ProductTrail } from "@/components/products/ProductTemplates";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { ProductSpecifications, SpecificationTable } from "@/components/products/ProductSpecifications";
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
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: (
      <div className="space-y-3">
        <p>The same MOQ policy applies to YP7101, YP7201 and YP7202. Standard blood pressure monitors are available from <strong>100 units</strong>, while private-label orders start at <strong>1,000 units</strong>, depending on the customization requirements.</p>
        <div className="[&_col:first-child]:w-3/5 [&_col:last-child]:w-2/5">
          <SpecificationTable
            title="Minimum order quantities for upper-arm blood pressure monitors"
            columns={["Customization Options", "MOQ"]}
            rows={[
              { key: "standard", label: "Standard products without customization", values: ["100 units"] },
              { key: "logo", label: "Custom logo printing", values: ["1,000 units"] },
              { key: "packaging", label: "Custom retail box and user manual", values: ["1,000 units"] },
              { key: "panel", label: "Custom front panel color, graphics or printing", values: ["1,000 units"] },
              { key: "cuff-logo", label: "Custom logo printing on the cuff", values: ["1,000 units"] },
              { key: "bluetooth", label: "Bluetooth-enabled models", values: ["1,000 units"] },
              { key: "housing", label: "Custom housing color", values: ["3,000 units"] },
              { key: "cuff-material", label: "Custom cuff color or fabric", values: ["3,000 units"] },
            ]}
          />
        </div>
        <ul className="list-disc space-y-1 pl-5">
          <li>For combined customization options, the highest applicable MOQ applies.</li>
          <li>Smaller orders may be accepted with additional charges based on the actual customization costs.</li>
        </ul>
      </div>
    ),
  },
  {
    question: "What are your sample and production lead times?",
    answer: (
      <div className="space-y-3">
        <SpecificationTable
          title="Sample and production lead times for upper-arm blood pressure monitors"
          columns={["Order Type", "Lead Time"]}
          rows={[
            { key: "sample", label: "Standard samples", values: [<><strong>3 business days</strong> from the day after we confirm your sample request</>] },
            { key: "custom-sample", label: "Customized samples", values: ["Confirmed individually, starting from artwork approval"] },
            { key: "standard", label: "Standard bulk orders", values: [<><strong>21 business days</strong> after receipt of advance payment</>] },
            { key: "oem", label: "OEM orders", values: ["Confirmed according to customization requirements"] },
          ]}
        />
        <p>All lead times exclude shipping time. Rush orders are subject to individual confirmation.</p>
      </div>
    ),
  },
  {
    question: "What cuff sizes are available?",
    answer: (
      <div id="cuff-options" className="scroll-mt-40 space-y-3">
        <p>The following upper-arm cuff sizes are available for YP7101, YP7201 and YP7202.</p>
        <div className="[&_col:first-child]:w-1/2 sm:[&_col:first-child]:w-3/5 max-sm:[&_th]:px-2 max-sm:[&_td]:px-2 max-[360px]:[&_thead]:text-[13px]">
          <SpecificationTable
            title="Standard and optional upper-arm cuffs"
            columns={["Cuff Size (Arm Circumference)", "Configuration"]}
            rows={[
              { key: "standard", label: "22–32 cm", values: ["Standard"] },
              { key: "optional", label: "22–36 cm", values: ["Optional"] },
            ]}
          />
        </div>
        <p>The minimum order quantity (MOQ) is the same for both cuff sizes.</p>
      </div>
    ),
  },
  {
    question: "Have your blood pressure monitors been evaluated for clinical accuracy?",
    answer: (
      <div className="space-y-2">
        <p>A representative model of our upper-arm blood pressure monitor series was evaluated in a clinical study using the methods described in <strong>ISO 81060-2</strong>. The study covered both standard and optional cuff sizes.</p>
        <p>Customers may request access to the clinical study report or a summary under a non-disclosure agreement (NDA).</p>
      </div>
    ),
  },
  {
    question: "Can you support product registration under our own brand?",
    answer: (
      <div className="space-y-2">
        <p>Yes. Our dedicated regulatory team supports private-label product registration. Available documents, including LOA, CFS and relevant test reports, are confirmed based on your target market, product model and registration checklist.</p>
        <p>Confidential documents require a signed NDA. Existing registration documents are provided at no additional charge for orders of <strong>1,000 units or more</strong>. Additional third-party testing and certification costs are subject to separate agreement.</p>
      </div>
    ),
  },
  {
    question: "Can your Bluetooth blood pressure monitors connect to our own app?",
    answer: (
      <>
        <p>Yes. Bluetooth connectivity is available as an option for YP7101, YP7201 and YP7202. Our engineering team can assist with integration into your own app.</p>
        <Link href="/oem-odm#bluetooth-sdk" className="text-link mt-1 gap-2 underline">
          Explore Bluetooth Integration <span aria-hidden="true">→</span>
        </Link>
      </>
    ),
  },
  {
    question: "What is your warranty policy?",
    answer: (
      <p>We offer a <strong>12-month warranty</strong> on the main unit from the date of shipment. Warranty coverage for cuffs and accessories is confirmed separately.</p>
    ),
  },
];

export default function BloodPressureMonitorProductPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductCategoryPage
        title="Upper-Arm Blood Pressure Monitors"
        description="Choose from three front panels. All models share the same specifications and cuff options."
        modelsId="bp-platforms"
        breadcrumbs={<ProductTrail current="Blood Pressure Monitors" />}
        modelCards={
          <ProductModelGrid models={bloodPressureMonitorModels.map(({ model, detail, frontImage }) => ({
            model,
            description: detail,
            image: frontImage,
            href: getBloodPressureMonitorDetailHref(model),
            quote: getProductInquiryHref("blood-pressure-monitor", model, "quote"),
          }))} />
        }
        specifications={
          <>
            <SharedSpecificationAnchor />
            <ProductSpecifications id="bp-specification" title="Shared Specifications" groups={specifications} />
            <SharedRegulatoryLinks family="bloodPressure" />
          </>
        }
        faq={purchasingFaq}
      />
    </>
  );
}
