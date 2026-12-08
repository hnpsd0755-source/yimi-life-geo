import type { Metadata } from "next";
import Link from "next/link";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { pediatricPulseOximeterDesigns, pulseOximeterImages } from "@/data/pulseOximeterImages";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { siteUrl } from "@/data/siteUrl";

const title = "Pediatric Fingertip Pulse Oximeters | YimiLife";
const description = "Compare YimiLife YM601 and YM603 pediatric fingertip pulse oximeters. Review their individual designs, model documents and private-label quote options.";
const canonical = siteUrl("/products/pediatric-pulse-oximeter");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [pulseOximeterImages.YM601] },
};

const models = ["YM601", "YM603"] as const;

export default function PediatricPulseOximeterPage() {
  return (
    <main className="bg-white text-ink">
      <section className="border-b border-line bg-canvas">
        <div className="site-container py-9 sm:py-12">
          <Link href="/products/pulse-oximeter#pulse-oximeter-models" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            Fingertip Pulse Oximeters
          </Link>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Pediatric Fingertip Pulse Oximeters</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
            Compare pediatric fingertip oximeter designs for your private-label order. Select a photo to see the designs for each model.
          </p>
          <div className="mt-5">
            <Link href={getPulseOximeterInquiryHref("YM06 Child", "quote")} className="button-primary">Request a Private-Label Quote</Link>
          </div>
        </div>
      </section>

      <section className="site-container py-8 sm:py-10" aria-labelledby="pediatric-models">
        <h2 id="pediatric-models" className="text-2xl font-semibold tracking-tight sm:text-3xl">Compare YM601 and YM603</h2>
        <p className="mt-2 text-sm leading-6 text-copy">
          Both models have a 0.96-inch TFT display and an optional buzzer. Review the selected model’s documentation for the intended user group and destination market.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {models.map((model) => (
            <article key={model} className="flex flex-col rounded-xl border border-line p-4 sm:p-5">
              <h3 className="mb-3 text-xl font-semibold">{model}</h3>
              <ModelPhotoGallery model={model} photos={pediatricPulseOximeterDesigns[model]} compact />
              <div className="mt-auto pt-4">
                <div className="flex flex-wrap gap-3">
                  <Link href={getPulseOximeterDetailHref(model)} className="button-secondary">View {model} Details</Link>
                  <Link href={getPulseOximeterInquiryHref(model, "quote")} className="button-primary">Quote {model}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="border-t border-line bg-canvas">
        <div className="site-container grid gap-4 py-7 sm:grid-cols-2">
          <section aria-labelledby="pediatric-order">
            <h2 id="pediatric-order" className="text-xl font-semibold">Private-Label Options</h2>
            <p className="mt-2 text-sm leading-6 text-copy">Discuss device branding, gift box, instructions for use and labels for the selected model.</p>
            <Link href="/oem-odm#existing-model-oem" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM Customization</Link>
          </section>
          <section aria-labelledby="pediatric-documents">
            <h2 id="pediatric-documents" className="text-xl font-semibold">Model &amp; Market Documents</h2>
            <p className="mt-2 text-sm leading-6 text-copy">Use the exact model on your quote when checking which records apply in your market.</p>
            <Link href="/manufacturing-quality#model-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Regulatory Documents</Link>
          </section>
        </div>
      </div>
    </main>
  );
}
