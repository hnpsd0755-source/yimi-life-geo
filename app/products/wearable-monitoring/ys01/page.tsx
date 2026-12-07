import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";

const title = "YS01 Infant Foot-Worn Pulse Oximeter";
const description = "Explore the YimiLife YS01 infant foot-worn pulse oximeter and request model information for your OEM/ODM project.";
const canonical = siteUrl("/products/wearable-monitoring/ys01");
const inquiryHref = getProductInquiryHref("wearable-monitoring", "YS01");

export const metadata: Metadata = {
  title: `${title} | YimiLife`,
  description,
  alternates: { canonical },
  openGraph: { title: `${title} | YimiLife`, description, url: canonical, type: "website" },
};

const specifications = [
  {
    title: "Product Identification",
    rows: [
      ["Model", "YS01"],
      ["Product type", "Infant foot-worn pulse oximeter"],
      ["Wearing position", "Foot"],
      ["Measurement", "SpO₂"],
    ],
  },
] as const;

const referenceUrl = "https://www.viatomtech.com/po7-babyo2";
const referenceImage = "https://static.wixstatic.com/media/6391ef_524b1dc2bad949b696d918bb64fd6412~mv2.png";
const referenceSpecs = [
  {
    title: "Viatom BabyO2 S2 Hardware",
    rows: [
      ["Wearable unit dimensions", "49 × 27 × 14 mm"],
      ["Charge time", "2–3 hours"],
      ["On-device storage", "4 sessions, up to 10 hours each"],
    ],
  },
] as const;

export default function YS01DetailPage() {
  const showReviewReference = process.env.NODE_ENV === "development";

  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={title}
        description="An infant foot-worn pulse oximeter from YimiLife. Request model information for your OEM/ODM project."
        media={
          showReviewReference ? (
            <figure className="overflow-hidden rounded-2xl border border-line bg-canvas">
              <figcaption className="border-b border-line px-4 py-3 text-sm font-semibold text-ink">
                Competitor photo for layout review. <a href={referenceUrl} className="text-brand-800 underline underline-offset-4">Viatom BabyO2 S2</a>
              </figcaption>
              <div className="relative aspect-[16/10] bg-white">
                <Image src={referenceImage} alt="Viatom BabyO2 S2 reference product" fill unoptimized loading="eager" className="object-contain p-4" />
              </div>
            </figure>
          ) : (
            <div className="grid aspect-[16/10] place-items-center rounded-2xl border border-line bg-canvas p-6 text-center">
              <p className="text-sm font-medium text-copy">YS01 product photography pending</p>
            </div>
          )
        }
      >
        <Link href={inquiryHref} className="button-primary">Ask About YS01</Link>
        <a href="#specification-title" className="button-secondary">View Specifications</a>
        <Link href="/products/wearable-monitoring#wearable-pulse-oximeters" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Wearable Pulse Oximeters</Link>
      </ProductPageHero>

      <section className="site-section-compact site-container" aria-labelledby="specification-title">
        <h2 id="specification-title" className="mb-4 scroll-mt-28 text-3xl font-semibold tracking-tight">Product Specifications</h2>
        <ProductSpecifications id="technical-specifications" title="YS01 Specification" groups={specifications} expanded />
        {showReviewReference && (
          <section className="mt-6 rounded-xl border border-line bg-canvas p-4 sm:p-5" aria-labelledby="competitor-reference-title">
            <h3 id="competitor-reference-title" className="text-lg font-semibold tracking-tight">Competitor Specifications for Layout Review</h3>
            <p className="my-3 text-sm text-copy">
              These figures apply to the Viatom reference model. <a href={referenceUrl} className="font-semibold text-brand-800 underline underline-offset-4">View the manufacturer’s specification</a>.
            </p>
            <ProductSpecifications id="reference-specifications" title="Viatom BabyO2 S2 Reference" groups={referenceSpecs} expanded />
          </section>
        )}
      </section>

      <section className="border-y border-line bg-canvas" aria-labelledby="model-documents">
        <div className="site-container py-7">
          <h2 id="model-documents" className="text-xl font-semibold tracking-tight">Model Documentation</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-copy">Share your destination market and configuration requirements so our team can review the applicable YS01 documentation with you.</p>
          <Link href="/oem-odm" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Explore OEM/ODM Services</Link>
        </div>
      </section>
    </main>
  );
}
