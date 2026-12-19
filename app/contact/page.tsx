import { breadcrumbs } from "@/data/breadcrumbs";
import { companyProfile, companyTelephoneHref } from "@/data/companyProfile";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { findProductInquiry, odmProductFamilies, wearablePulseOximeterModels, wearableTemperaturePatchInterest } from "@/data/productInquiries";
import { handheldPulseOximeterInterest, handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { pulseOximeterModels } from "@/data/pulseOximeterModels";
import { thermometerModels } from "@/data/thermometerModels";
import { pediatricPulseOximeterDesigns } from "@/data/pulseOximeterImages";
import { pulseOximeterCategory } from "./inquiry-fields";
import { ProjectInquiryForm } from "./ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Submit OEM/ODM Project Requirements | Contact YimiLife",
  description:
    "Submit medical device OEM/ODM inquiries to YimiLife for pulse oximeters, blood pressure monitors and wearable monitoring projects.",
  alternates: {
    canonical: siteUrl("/contact"),
  },
  openGraph: {
    title: "Submit OEM/ODM Project Requirements | Contact YimiLife",
    description:
      "Send YimiLife an inquiry about quotes, samples, product specifications or customization.",
    url: siteUrl("/contact"),
    siteName: "YimiLife",
    type: "website",
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": siteUrl("/contact#webpage"),
  url: siteUrl("/contact"),
  description: metadata.description,
  publisher: { "@id": siteUrl("/#organization") },
  breadcrumb: breadcrumbs([{ name: "Contact", href: "/contact" }]),
  mainEntity: {
    "@type": "ContactPoint", contactType: "OEM/ODM inquiries",
    name: companyProfile.contactName,
    email: companyProfile.email,
    telephone: companyProfile.telephone,
  },
  isPartOf: { "@id": siteUrl("/#website") },
  about: { "@id": siteUrl("/#organization") },
};

function getDocumentRequest(product: string | string[] | undefined, model: string | undefined) {
  if (!model) return;
  switch (product) {
    case "wearable-temperature-patch":
      return "Please send the specification sheet and available technical documents for this thermometer.";
    case "nebulizers":
      return "Please send the technical documents for the selected nebulizer model and power supply.";
    case "pulse-oximeter":
      if (wearablePulseOximeterModels.some((item) => item === model)) {
        return "Please send the specifications and available technical documents for this wearable pulse oximeter.";
      }
  }
}

const pulseOximeterInquiries = [
  {
    request: "wearable-project",
    title: "Wearable Pulse Oximeter Project",
    introduction: "Tell us how the device will be worn and which readings you need.",
    message: "I’d like to discuss a wearable pulse oximeter project. Please help me choose a model and review the sensor and connectivity options.",
  },
  {
    request: "pulsematrix",
    title: "PulseMatrix™ Technical Inquiry",
    introduction: "Share the model you’re evaluating and the conditions you want to test.",
    message: "Please confirm which PulseMatrix™ features and verification records are available for the pulse oximeter I’m evaluating.",
  },
  {
    request: "moq-lead-time",
    title: "Fingertip Pulse Oximeter MOQ & Lead Time",
    introduction: "Include your estimated quantity, preferred model and any customization you need.",
    message: "Please confirm the MOQ and lead times for fingertip pulse oximeter samples and bulk orders.",
  },
  {
    request: "blue-housing-project",
    title: "Discuss a Similar Private-Label Project",
    introduction: "Tell us which housing, packaging or design changes you have in mind.",
    message: "I’d like a custom pulse oximeter like the one with a blue housing and branded packaging.",
  },
  {
    request: "low-perfusion",
    title: "PI 0.1% Low-Perfusion Inquiry",
    introduction: "Include your preferred model, sensor and test conditions if known.",
    message: "I’d like to check whether the model I’m considering has been tested at PI 0.1%.",
  },
  {
    request: "motion-conditions",
    title: "Motion Conditions Inquiry",
    introduction: "Tell us which device and sensor you’re considering and what kind of movement you expect.",
    message: "I’d like to check what information is available for my model under motion conditions.",
  },
  {
    request: "skin-pigmentation",
    title: "Skin Pigmentation Inquiry",
    introduction: "Include the model, target market and any specific documentation you need.",
    message: "I’d like to know what information is available on SpO₂ performance across diverse skin pigmentation for my model.",
  },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { product, interest, request, design, appearance, color } = await searchParams;
  const isLegacyWearable = product === "wearable-monitoring" || product === "yw01-wearable-pulse-oximeter";
  const inquiryKey = isLegacyWearable && interest === wearableTemperaturePatchInterest
    ? "wearable-temperature-patch"
    : product;
  const inquiry = typeof inquiryKey === "string" ? findProductInquiry(inquiryKey, interest) : undefined;
  const isHandheldInterest = interest === handheldPulseOximeterInterest ||
    handheldPulseOximeterModels.some(({ model }) => model === interest);
  const pulseInterest =
    typeof interest === "string" && (isHandheldInterest ||
      wearablePulseOximeterModels.some((model) => model === interest) ||
      pulseOximeterModels.some(({ model, appearanceSeries }) => model === interest || appearanceSeries === interest))
      ? interest
      : product === "yw01-wearable-pulse-oximeter" ? "YW01" : undefined;
  const selectedInterest = inquiry ? inquiry.selectedInterest : pulseInterest;
  const selectedCategory = inquiry?.label ?? (
    product === "pulse-oximeter" || isLegacyWearable || pulseInterest ? pulseOximeterCategory : undefined
  );
  const isBloodPressureSample = request === "sample" && inquiryKey === "blood-pressure-monitor" && selectedInterest !== undefined;
  const isThermometerSample = request === "sample" && inquiryKey === "wearable-temperature-patch" && selectedInterest !== undefined;
  const isSampleRequest = isBloodPressureSample || isThermometerSample || (request === "sample" && selectedCategory === pulseOximeterCategory);
  const isQuote = request === "quote" && !!selectedCategory;
  const isWearable = wearablePulseOximeterModels.some((model) => model === selectedInterest);
  const isPrivateLabelQuote = isQuote && selectedCategory === pulseOximeterCategory && !isHandheldInterest && !isWearable;
  const isQualityRequest = request === "quality-documents";
  const selectedColor = inquiryKey === "wearable-temperature-patch" && (isQuote || isThermometerSample)
    ? thermometerModels.find(({ model }) => model === selectedInterest)?.photos
        .find((photo) => "group" in photo && photo.group === "Colors" && photo.label === color)?.label
    : undefined;
  const selectedDesign = (isPrivateLabelQuote || isSampleRequest || isQualityRequest) && (selectedInterest === "YM601" || selectedInterest === "YM603")
    ? pediatricPulseOximeterDesigns[selectedInterest].find(({ label }) => label === appearance)?.label
    : undefined;
  const preferenceLine = selectedColor ? `Preferred color: ${selectedColor}`
    : selectedDesign ? `Preferred design: ${selectedDesign}` : "";
  const studioDesignId = isPrivateLabelQuote &&
    (selectedInterest === "YM403" || selectedInterest === "YM503") &&
    typeof design === "string" && /^[a-f0-9-]{36}$/.test(design)
    ? design : undefined;
  const isModuleDocumentRequest = request === "module-documents" && inquiryKey === "monitoring-modules" && selectedInterest !== undefined;
  const documentRequest = request === "documents" ? getDocumentRequest(inquiryKey, selectedInterest) : undefined;
  const isOdmRequest = request === "odm" && odmProductFamilies.some(({ product }) => product === inquiryKey);
  const pulseInquiry = product === "pulse-oximeter"
    ? pulseOximeterInquiries.find((item) => item.request === request)
    : undefined;
  const title = pulseInquiry
    ? pulseInquiry.title
    : isPrivateLabelQuote ? "Request a Private-Label Pulse Oximeter Quote"
    : isQuote ? "Request a Quote"
    : isThermometerSample ? "Request a Thermometer Sample"
    : isBloodPressureSample ? "Request a Blood Pressure Monitor Sample"
    : isSampleRequest ? "Request a Pulse Oximeter Sample"
    : isModuleDocumentRequest ? "Request SpO₂ Module Documents"
    : isQualityRequest ? "Request Quality or Model Documents"
    : documentRequest ? "Request Technical Documents"
    : isOdmRequest ? "Discuss an ODM Project" : "OEM/ODM Inquiry";
  const introduction = pulseInquiry
    ? pulseInquiry.introduction
    : isQualityRequest ? "Tell us which quality documents you need. Include the model and destination market if applicable."
    : documentRequest || isModuleDocumentRequest
      ? "Check the model and tell us your destination market and which documents you need."
      : isPrivateLabelQuote
        ? "Share your target market and estimated first order. We can quote your chosen model or recommend options with an indicative quote."
        : isQuote
          ? "Check the model and add your order quantity or customization needs if known."
        : isSampleRequest
          ? "Tell us which model you want to evaluate. We will confirm sample availability and timing by email."
          : isOdmRequest
            ? "Share what you need to design, customize or integrate. We will follow up by email."
            : "Tell us what you need. We will follow up by email.";
  const initialRequest = pulseInquiry
    ? pulseInquiry.message
    : isQuote && !isPrivateLabelQuote ? "Please send me a quote for the selected product."
    : isSampleRequest ? "I'd like to request a sample."
    : isModuleDocumentRequest ? "Please send the datasheet and available integration documents for this module."
    : isQualityRequest && selectedDesign ? "Please share the available quality documents for this model."
    : isQualityRequest ? "Please share the available quality documents and inspection information for our project."
    : isOdmRequest ? "I would like to discuss an ODM project." : documentRequest;

  return (
    <main className="bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...contactSchema, name: title }).replace(/</g, "\\u003c") }}
      />
      <section id="project-inquiry" className="site-container scroll-mt-24 py-9 sm:py-12" aria-labelledby="inquiry-title">
        <div className="mx-auto max-w-[46rem]">
          <h1 id="inquiry-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-copy sm:text-base">
            {introduction}
          </p>
          {isSampleRequest && !selectedInterest && (
            <Link href="/products/fingertip-pulse-oximeter#pulse-oximeter-models" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              Compare Pulse Oximeter Models
            </Link>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 rounded-xl border border-line bg-white px-4 py-1 text-sm">
            <p className="font-semibold text-ink">{companyProfile.contactName}</p>
            <a href={companyTelephoneHref} className="text-link whitespace-nowrap underline">
              {companyProfile.telephone}
            </a>
            <a href={"mailto:" + companyProfile.email} className="text-link break-all underline">
              {companyProfile.email}
            </a>
          </div>
          <ProjectInquiryForm
            key={JSON.stringify([selectedCategory, selectedInterest, initialRequest, isPrivateLabelQuote, studioDesignId, preferenceLine])}
            preferenceLine={preferenceLine}
            isQuote={isQuote}
            studioDesignId={studioDesignId}
            selectedInterest={selectedInterest}
            selectedCategory={selectedCategory}
            initialRequest={initialRequest}
            isPrivateLabelQuote={isPrivateLabelQuote}
          />
        </div>
      </section>
    </main>
  );
}
