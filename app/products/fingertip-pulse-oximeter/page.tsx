import { CollectionSchema } from "@/components/products/CatalogSchema";
import { fingertipMOQ, productionStart, productionTime, sampleStart, sampleTime, shippingNote, smallOrderNote } from "@/data/fingertipOrdering";
import { SharedRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import type { Metadata } from "next";
import { siteUrl } from "@/data/siteUrl";
import { ProductTrail } from "@/components/products/ProductTemplates";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductSpecifications, SpecificationSection, SpecificationTable } from "@/components/products/ProductSpecifications";
import { PulseOximeterSelector } from "@/components/products/pulse-oximeter/PulseOximeterSelector";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getBuyingGuideHref, pulseOximeterGuideSlugs } from "@/data/pulseOximeterBuyingGuides";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { fingertipDimensions, fingertipSpecificationsHref, fingertipTechnicalSpecifications } from "../pulse-oximeter/_data/fingertip-specifications";

const title = "Fingertip Pulse Oximeter Manufacturer | YimiLife";
const description = "Explore private-label fingertip pulse oximeters for adults and children. Over 5 million units shipped across the Prime, Neo and Lite series combined.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: siteUrl("/products/fingertip-pulse-oximeter"),
  },
  openGraph: {
    title,
    description,
    url: siteUrl("/products/fingertip-pulse-oximeter"),
    siteName: "YimiLife",
    type: "website",
  },
};

const optionalBluetoothModels = pulseOximeterModels.filter(({ bluetooth }) => bluetooth === "Optional");

const specificationGroups = [
  {
    title: "Dimensions by Style (L × W × H)",
    rows: fingertipDimensions.map(([series, dimensions]) => [series.join(", "), "Approx. " + dimensions] as const),
  },
  { title: "Measurement, Power & Operating Conditions", rows: fingertipTechnicalSpecifications },
];

const purchasingFaq = [
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: (
      <div className="space-y-3">
        <p>Standard fingertip pulse oximeters are available from {fingertipMOQ.standard}. Private-label orders start at {fingertipMOQ.branding}, depending on the customization.</p>
        <div className="[&_col:first-child]:w-3/5 [&_col:last-child]:w-2/5">
          <SpecificationTable
            title="Minimum order quantities for fingertip pulse oximeters"
            columns={["Customization Options", "MOQ"]}
            rows={[
              { key: "standard", label: "Standard products without customization", values: [fingertipMOQ.standard] },
              { key: "logo", label: "Custom logo printing", values: [fingertipMOQ.branding] },
              { key: "packaging", label: "Custom retail box and user manual", values: [fingertipMOQ.branding] },
              { key: "lens", label: "Custom lens color", values: [fingertipMOQ.branding] },
              { key: "startup", label: "Custom startup logo", values: [fingertipMOQ.branding] },
              { key: "housing", label: "Custom housing color", values: [fingertipMOQ.housing] },
              { key: "full", label: "Custom housing color, logo and packaging", values: [fingertipMOQ.housing] },
            ]}
          />
        </div>
        <p>{smallOrderNote} Contact us for a quotation tailored to your requirements.</p>
      </div>
    ),
  },
  {
    question: "What are your sample and production lead times?",
    answer: (
      <div className="space-y-3">
        <SpecificationTable
          title="Sample and production lead times for fingertip pulse oximeters"
          columns={["Order Type", "Lead Time"]}
          rows={[
            { key: "sample", label: "Standard samples", values: [<><strong>{sampleTime}</strong> {sampleStart}</>] },
            { key: "custom-sample", label: "Customized samples", values: ["Confirmed individually, starting from artwork approval"] },
            { key: "standard", label: "Standard bulk orders", values: [<><strong>{productionTime}</strong> {productionStart}</>] },
            { key: "oem", label: "OEM orders", values: ["Confirmed according to customization requirements"] },
          ]}
        />
        <p>{shippingNote}</p>
      </div>
    ),
  },
  {
    question: "Can you support product registration under our own brand?",
    answer: (
      <div className="space-y-2">
        <p>Yes. Our dedicated regulatory team supports private-label product registration. Available documents, including LOA, CFS and relevant test reports, are confirmed based on your target market, product model and registration checklist.</p>
        <p>Confidential documents require a signed NDA. Registration support is provided at no additional charge for orders of <strong>1,000 units or more</strong>.</p>
      </div>
    ),
  },
  {
    question: "Can your Bluetooth pulse oximeters connect to our own app?",
    answer: (
      <>
        <p>Yes. Our Bluetooth-enabled pulse oximeters support integration with your own app. Our engineering team can assist with the integration process.</p>
        <Link href="/oem-odm#bluetooth-sdk" className="text-link mt-1 gap-2 underline">
          Explore Bluetooth Integration <span aria-hidden="true">→</span>
        </Link>
      </>
    ),
  },
];

const buyerLinkClass = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4";

function FingertipSpecifications() {
  return (
    <SpecificationSection id="fingertip-specifications" titleId="fingertip-specifications-title" title="Fingertip Specifications">
      <ProductSpecifications
        id="fingertip-specification-title"
        title="Full Fingertip Specifications"
        groups={specificationGroups}
      />
      <SharedRegulatoryLinks family="fingertip" />
    </SpecificationSection>
  );
}

function BuyerResources() {
  return (
    <div className="site-container site-card-grid pt-8 sm:pt-10 md:grid-cols-2 lg:pt-12">
      <CapabilityCard
        id="private-label-options"
        as="section"
        heading="h2"
        titleId="private-label-options-title"
        title="Private-Label Options"
        description="Discuss logo, housing color, packaging, instructions for use and labels. Bluetooth and sound options vary by model."
      >
        <div className="mt-1 flex flex-wrap gap-x-5">
          <Link href={expandedProjectWorkflowHref} scroll={false} className={buyerLinkClass}>OEM Customization Process</Link>
          <a href="/3d-studio/preview.html" className={buyerLinkClass}>Customize Chic or Male in 3D</a>
          <Link href={getPulseOximeterInquiryHref(undefined, "sample")} className={buyerLinkClass}>Request a Sample</Link>
          <Link href="#fingertip-ordering" className={buyerLinkClass}>MOQ &amp; Lead Time</Link>
        </div>
        <details id="bluetooth-pulse-oximeters" className="scroll-mt-28 border-t border-line">
          <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-brand-800">
            Fingertip Models With Optional Bluetooth
          </summary>
          <ul className="flex flex-wrap gap-2 pb-1">
            {optionalBluetoothModels.map(({ model }) => (
              <li key={model}>
                <Link href={getPulseOximeterDetailHref(model)} className="inline-flex min-h-11 items-center rounded-lg border border-line px-3 text-sm font-semibold text-brand-800 hover:border-brand-500">
                  {model}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </CapabilityCard>
      <CapabilityCard
        id="sourcing-guides"
        as="section"
        heading="h2"
        titleId="sourcing-guides-title"
        title="Buying Guides"
      >
        <div className="mt-1 flex flex-col items-start">
          <Link href="/manufacturing-quality#credential-documents" className={buyerLinkClass}>Regulatory Documents by Market</Link>
          <Link href="/manufacturing-quality#production-calibration" className={buyerLinkClass}>Production Testing &amp; Calibration</Link>
          <Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.fda)} className={buyerLinkClass}>Verify FDA 510(k) Clearance for a Model</Link>
          <Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.manufacturing)} className={buyerLinkClass}>Pulse Oximeter Manufacturing Process</Link>
        </div>
      </CapabilityCard>
    </div>
  );
}

export default function FingertipPulseOximeterPage() {
  return (
    <main className="bg-white text-ink">
      <CollectionSchema
        section="fingertip" name="Fingertip Pulse Oximeters" description={description}
        items={pulseOximeterModels.map(({ model }) => ({ name: model, href: getPulseOximeterDetailHref(model) }))}
      />
      <div className="site-container pt-2 sm:pt-4">
        <ProductTrail category={{ title: "Pulse Oximeters", href: "/products/pulse-oximeter" }} current="Fingertip" />
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl lg:mt-6">Fingertip Pulse Oximeters</h1>
        <p className="mt-3 leading-7 text-pretty text-copy">Compare adult and pediatric models for private-label orders, with custom branding and packaging.</p>
        <Link href={fingertipSpecificationsHref} className="text-link mt-1 underline">View Specifications</Link>
      </div>
      <PulseOximeterSelector />
      <FingertipSpecifications />
      <BuyerResources />
      <div id="fingertip-ordering" className="scroll-mt-28">
        <ProcurementFaq items={purchasingFaq} />
      </div>
    </main>
  );
}
