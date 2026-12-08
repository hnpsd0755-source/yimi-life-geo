import type { Metadata } from "next";
import Link from "next/link";
import { clinicalThermometersCategory, getProductInquiryHref, wearableTemperaturePatchInterest } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";

const title = "Wearable Temperature Patch | YimiLife";
const description = "Explore the YimiLife wearable temperature patch for OEM/ODM projects. Request product specifications and discuss requirements for your target market.";
const canonical = siteUrl("/products/wearable-temperature-patch");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website" },
};

const inquiryHref = getProductInquiryHref("wearable-temperature-patch", wearableTemperaturePatchInterest);

export default function WearableTemperaturePatchPage() {
  return (
    <main className="bg-white text-ink">
      <section className="border-b border-line bg-canvas">
        <div className="site-container py-10 sm:py-14">
          <div className="flex flex-wrap items-center gap-x-2 text-sm">
            <Link href="/#products" className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4">All Products</Link>
            <span aria-hidden="true" className="text-copy">/</span>
            <span className="font-medium text-copy">{clinicalThermometersCategory}</span>
          </div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Wearable Temperature Patch</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
            A patch-format product for temperature monitoring. Discuss specifications, documentation and OEM/ODM requirements for your market.
          </p>
          <div className="mt-5">
            <Link href={inquiryHref} className="button-primary">Request Product Information</Link>
          </div>
        </div>
      </section>

      <div className="site-container grid gap-4 py-8 sm:grid-cols-2 sm:gap-6 sm:py-10">
        <section className="rounded-xl border border-line p-5 sm:p-6" aria-labelledby="temperature-documents">
          <h2 id="temperature-documents" className="text-xl font-semibold tracking-tight">Specifications &amp; Market Documents</h2>
          <p className="mt-2 text-sm leading-6 text-copy">
            Share the intended use and destination market so we can review the applicable model specification and documents with your team.
          </p>
        </section>
        <section className="rounded-xl border border-line p-5 sm:p-6" aria-labelledby="temperature-oem">
          <h2 id="temperature-oem" className="text-xl font-semibold tracking-tight">OEM/ODM Project Review</h2>
          <p className="mt-2 text-sm leading-6 text-copy">
            Include your expected order quantity, branding requirements and any data or system integration needs for project review.
          </p>
          <Link href="/oem-odm" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Explore OEM/ODM Services</Link>
        </section>
      </div>
    </main>
  );
}
