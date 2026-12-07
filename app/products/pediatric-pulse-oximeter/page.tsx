import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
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

const designs = [
  { model: "YM601", name: "Panda design" },
  { model: "YM603", name: "Elephant design" },
] as const;

export default function PediatricPulseOximeterPage() {
  return (
    <main className="bg-white text-ink">
      <section className="border-b border-line bg-canvas">
        <div className="site-container py-9 sm:py-12">
          <Link href="/products/pulse-oximeter" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            Fingertip Pulse Oximeters
          </Link>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Pediatric Fingertip Pulse Oximeters</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
            Compare the YM601 panda and YM603 elephant designs for your private-label fingertip oximeter order.
          </p>
          <div className="mt-5">
            <Link href={getPulseOximeterInquiryHref("YM06 Child", "quote")} className="button-primary">Request a Private-Label Quote</Link>
          </div>
        </div>
      </section>

      <section className="site-container py-8 sm:py-10" aria-labelledby="pediatric-models">
        <h2 id="pediatric-models" className="text-2xl font-semibold tracking-tight sm:text-3xl">Compare YM601 and YM603</h2>
        <p className="mt-2 text-sm leading-6 text-copy">
          Both designs have a 0.96-inch TFT display and an optional buzzer. Review the selected model’s documentation for the intended user group and destination market.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {designs.map(({ model, name }) => (
            <article key={model} className="overflow-hidden rounded-xl border border-line">
              <div className="relative aspect-[16/9] bg-canvas">
                <Image src={pulseOximeterImages[model]} alt={`${model} fingertip pulse oximeter in the ${name.toLowerCase()}`} fill loading={model === "YM601" ? "eager" : "lazy"} sizes="(min-width: 1280px) 600px, (min-width: 640px) 45vw, 90vw" className="object-contain mix-blend-multiply" />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-xl font-semibold">{model}</h3>
                <p className="mt-1 text-sm text-copy">{name}</p>
                <div className="mt-4 flex flex-wrap gap-3">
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
