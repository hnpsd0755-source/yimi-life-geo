import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { findProductInquiry, wearablePulseOximeterModels, wearableTemperaturePatchInterest } from "@/data/productInquiries";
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
  const { product, interest, request } = await searchParams;
  const isLegacyWearable = product === "wearable-monitoring" || product === "yw01-wearable-pulse-oximeter";
  const inquiryKey = isLegacyWearable && interest === wearableTemperaturePatchInterest
    ? "wearable-temperature-patch"
    : product;
  const inquiry = typeof inquiryKey === "string" ? findProductInquiry(inquiryKey) : undefined;
  const isHandheldInterest = interest === handheldPulseOximeterInterest ||
    handheldPulseOximeterModels.some(({ model }) => model === interest);
  const pulseInterest =
    typeof interest === "string" && (isHandheldInterest ||
      wearablePulseOximeterModels.some((model) => model === interest) ||
      pulseOximeterModels.some(({ model, appearanceSeries }) => model === interest || appearanceSeries === interest))
      ? interest
      : product === "yw01-wearable-pulse-oximeter" ? "YW01" : undefined;
  const selectedInterest = inquiry
    ? inquiry.interests.find((item) => item === interest)
    : pulseInterest;
  const selectedCategory = inquiry?.label ?? (
    product === "pulse-oximeter" || isLegacyWearable || pulseInterest ? pulseOximeterCategory : undefined
  );
  const isSampleRequest = request === "sample" && selectedCategory === pulseOximeterCategory;
  const isPrivateLabelQuote = request === "quote" && selectedCategory === pulseOximeterCategory && !isHandheldInterest;
  const title = isPrivateLabelQuote
    ? "Request a Private-Label Pulse Oximeter Quote"
    : isSampleRequest ? "Request a Pulse Oximeter Sample" : "OEM/ODM Inquiry";
  const introduction = isPrivateLabelQuote
    ? "Share your target market and estimated first order. We can quote your chosen model or recommend options with an indicative quote."
    : isSampleRequest
      ? "Tell us which model you want to evaluate. We will confirm sample availability and timing by email."
      : "Tell us what you need. We will follow up by email.";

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
          <ProjectInquiryForm
            key={JSON.stringify([selectedCategory, selectedInterest, isSampleRequest, isPrivateLabelQuote])}
            selectedInterest={selectedInterest}
            selectedCategory={selectedCategory}
            initialRequest={isSampleRequest ? "I'd like to request a sample." : undefined}
            isPrivateLabelQuote={isPrivateLabelQuote}
          />
        </div>
      </section>
    </main>
  );
}
