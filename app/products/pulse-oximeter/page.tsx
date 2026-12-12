import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductSpecifications, SpecificationSection } from "@/components/products/ProductSpecifications";
import { PulseOximeterSelector } from "@/components/products/pulse-oximeter/PulseOximeterSelector";
import { handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getBuyingGuideHref, pulseOximeterGuideSlugs } from "@/data/pulseOximeterBuyingGuides";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { fingertipDimensions, fingertipTechnicalSpecifications } from "./_data/fingertip-specifications";

const pulseOximeterProductTypes = [
  {
    title: "Fingertip Pulse Oximeters",
    description: pulseOximeterModels.length + " models, including pediatric designs",
    href: "#pulse-oximeter-models",
    image: pulseOximeterImages.YM403,
    alt: "YM403 fingertip pulse oximeter",
  },
  {
    id: "handheld-section",
    title: "Handheld Pulse Oximeters",
    description: "Compare YH01 and YH02",
    href: "/products/handheld-pulse-oximeter",
    image: handheldPulseOximeterModels[0].image,
    alt: "YH01 handheld pulse oximeter with its external finger sensor",
  },
  {
    title: "Wearable Pulse Oximeters",
    description: "Compare YW01 and YS01",
    href: "/products/wearable-monitoring#wearable-pulse-oximeters",
    image: "/products/wearable/yw01-finger-probe-thumbnail.webp",
    alt: "YW01 wrist pulse oximeter with a wired finger probe",
  },
];

const optionalBluetoothModels = pulseOximeterModels.filter(({ bluetooth }) => bluetooth === "Optional");

const specificationGroups = [
  { title: "Shared Fingertip Specifications", rows: fingertipTechnicalSpecifications },
  {
    title: "Dimensions by Style (L × W × H)",
    rows: fingertipDimensions.map(([series, dimensions]) => [series.join(", "), "Approx. " + dimensions] as const),
  },
];

const purchasingFaq = [
  {
    question: "Which fingertip models are designed for children?",
    answer: "YM601 and YM603 are the pediatric fingertip models. Select Child in the Model Finder to compare their configurations.",
  },
  {
    question: "What are the MOQ and lead times for fingertip pulse oximeters?",
    answer: "Standard orders start at 500 units. Standard samples take 3 days, and production takes 21 days from receipt of advance payment. Private-label MOQ is confirmed by model. Customized sample timing is confirmed once artwork is finalized.",
  },
  {
    question: "How do I request a sample?",
    answer: "Use Compare Two Models to request a sample of a specific model, or use the sample link under Private-Label Options and enter the model you want to evaluate.",
  },
];

const buyerLinkClass = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4";

function PulseOximeterOverview() {
  return (
    <section className="site-section-compact site-container" aria-labelledby="pulse-oximeter-title">
      <h1 id="pulse-oximeter-title" className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Pulse Oximeters
      </h1>

      <nav aria-label="Pulse oximeter product types" className="mt-5 grid gap-3 md:grid-cols-3">
        {pulseOximeterProductTypes.map(({ id, title, description, href, image, alt }) => (
          <CompactLinkCard key={href} id={id} title={title} description={description} href={href} image={{ src: image, alt }} />
        ))}
      </nav>
    </section>
  );
}

function FingertipSpecifications() {
  return (
    <SpecificationSection id="fingertip-specifications" titleId="fingertip-specifications-title" title="Fingertip Specifications">
      <ProductSpecifications
        id="fingertip-specification-title"
        title="Full Fingertip Specifications"
        groups={specificationGroups}
      />
    </SpecificationSection>
  );
}

function BuyerResources() {
  return (
    <div className="site-container grid gap-4 pt-8 sm:pt-10 md:grid-cols-2 md:gap-5 lg:pt-12">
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
          <Link href={getPulseOximeterInquiryHref(undefined, "sample")} className={buyerLinkClass}>Request a Sample</Link>
          <Link href="/manufacturing-quality#ordering-terms" className={buyerLinkClass}>MOQ &amp; Lead Time</Link>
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
        id="model-documents"
        as="section"
        heading="h2"
        titleId="model-documents-title"
        title="Model Documents"
        description="Check the specific model and destination market before selecting documents for a private-label order."
      >
        <div className="mt-1 flex flex-wrap gap-x-5">
          <Link href="/manufacturing-quality#documents-by-model" className={buyerLinkClass}>Find Documents by Model</Link>
          <Link href="/manufacturing-quality#credential-documents" className={buyerLinkClass}>Regulatory Documents by Market</Link>
          <Link href="/manufacturing-quality#production-calibration" className={buyerLinkClass}>Production Testing &amp; Calibration</Link>
        </div>
        <details className="border-t border-line">
          <summary id="sourcing-guides-title" className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-brand-800">Buying Guides</summary>
          <div className="flex flex-wrap gap-x-5">
            <Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.fda)} className={buyerLinkClass}>Verify FDA 510(k) Clearance for a Model</Link>
            <Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.manufacturing)} className={buyerLinkClass}>Pulse Oximeter Manufacturing Process</Link>
          </div>
        </details>
      </CapabilityCard>
    </div>
  );
}

export default function PulseOximeterProductPage() {
  return (
    <main className="bg-white text-ink">
      <PulseOximeterOverview />
      <PulseOximeterSelector />
      <FingertipSpecifications />
      <BuyerResources />
      <div id="fingertip-ordering" className="scroll-mt-28">
        <ProcurementFaq items={purchasingFaq} />
      </div>
    </main>
  );
}
