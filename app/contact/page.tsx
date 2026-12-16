import { companyProfile, companyTelephoneHref } from "@/data/companyProfile";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { findProductInquiry, odmProductFamilies, wearablePulseOximeterModels, wearableTemperaturePatchInterest } from "@/data/productInquiries";
import { handheldPulseOximeterInterest, handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { pulseOximeterModels } from "@/data/pulseOximeterModels";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": siteUrl("/contact#webpage"),
  url: siteUrl("/contact"),
  name: "Submit OEM/ODM Project Requirements",
  isPartOf: { "@id": siteUrl("/#website") },
  about: { "@id": siteUrl("/#organization") },
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { product, interest, request, design } = await searchParams;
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
  const isSampleRequest = request === "sample" && selectedCategory === pulseOximeterCategory;
  const isPrivateLabelQuote = request === "quote" && selectedCategory === pulseOximeterCategory && !isHandheldInterest;
  const studioDesignId = isPrivateLabelQuote &&
    (selectedInterest === "YM403" || selectedInterest === "YM503") &&
    typeof design === "string" && /^[a-f0-9-]{36}$/.test(design)
    ? design : undefined;
  const isModuleDocumentRequest = request === "module-documents" && inquiryKey === "monitoring-modules" && selectedInterest !== undefined;
  const isOdmRequest = request === "odm" && odmProductFamilies.some(({ product }) => product === inquiryKey);
  const title = isPrivateLabelQuote
    ? "Request a Private-Label Pulse Oximeter Quote"
    : isSampleRequest ? "Request a Pulse Oximeter Sample"
    : isModuleDocumentRequest ? "Request SpO₂ Module Documents"
    : isOdmRequest ? "Discuss an ODM Project" : "OEM/ODM Inquiry";
  const introduction = isPrivateLabelQuote
    ? "Share your target market and estimated first order. We can quote your chosen model or recommend options with an indicative quote."
    : isSampleRequest
      ? "Tell us which model you want to evaluate. We will confirm sample availability and timing by email."
      : isOdmRequest
        ? "Share what you need to design, customize or integrate. We will follow up by email."
        : "Tell us what you need. We will follow up by email.";
  const initialRequest = isSampleRequest
    ? "I'd like to request a sample."
    : isModuleDocumentRequest ? "Please send the datasheet and available integration documents for this module."
    : isOdmRequest ? "I would like to discuss an ODM project." : undefined;

  return (
    <main className="bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
            <Link href="/products/pulse-oximeter#pulse-oximeter-models" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              Compare Pulse Oximeter Models
            </Link>
          )}
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 rounded-xl border border-line bg-white px-4 py-3 text-sm">
            <p className="font-semibold text-ink">{companyProfile.contactName}</p>
            <a href={companyTelephoneHref} className="font-medium text-brand-800 underline underline-offset-4">
              {companyProfile.telephone}
            </a>
            <a href={"mailto:" + companyProfile.email} className="break-all font-medium text-brand-800 underline underline-offset-4">
              {companyProfile.email}
            </a>
          </div>
          <ProjectInquiryForm
            key={JSON.stringify([selectedCategory, selectedInterest, initialRequest, isPrivateLabelQuote, studioDesignId])}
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
