import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getPulseOximeterModelPhotos } from "@/data/pulseOximeterImages";
import {
  getPulseOximeterDetailHref,
  getPulseOximeterInquiryHref,
  getPulseOximeterModel,
  pulseOximeterModels,
} from "@/data/pulseOximeterModels";
import { fingertipDimensions, fingertipTechnicalSpecifications } from "../_data/fingertip-specifications";

type ModelPageProps = { params: Promise<{ model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pulseOximeterModels.map(({ model }) => ({ model: model.toLowerCase() }));
}

export async function generateMetadata({ params }: ModelPageProps): Promise<Metadata> {
  const selected = getPulseOximeterModel((await params).model);
  if (!selected) notFound();

  const title = `${selected.model} Fingertip Pulse Oximeter | YimiLife`;
  const description = `See the ${selected.model} ${selected.appearanceSeries} design, ${selected.displaySize ?? selected.displayType} display configuration and sample inquiry options.`;
  const url = getPulseOximeterDetailHref(selected.model);
  const photo = getPulseOximeterModelPhotos(selected.model)[0];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "YimiLife", type: "website", images: photo ? [photo.src] : undefined },
  };
}

export default async function PulseOximeterModelPage({ params }: ModelPageProps) {
  const selected = getPulseOximeterModel((await params).model);
  if (!selected) notFound();

  const { model, appearanceSeries, displaySize, displayType, bluetooth, sound, targetUser, voice } = selected;
  const photos = getPulseOximeterModelPhotos(model);
  const dimensions = fingertipDimensions.find(([series]) => series.some((name) => name === appearanceSeries))?.[1];
  const configuration = [
    ["Display", displaySize ?? displayType],
    ["Intended user", targetUser],
    ["Bluetooth (BLE)", bluetooth === "Optional" ? "Optional" : "No"],
    ["Buzzer", sound === "Yes" ? "Included" : sound],
    ...(voice === "TBD" ? [] : [["Voice prompts", voice]]),
  ];
  const specificationRows = dimensions
    ? [["Dimensions (L × W × H)", `Approx. ${dimensions}`] as const, ...fingertipTechnicalSpecifications]
    : fingertipTechnicalSpecifications;

  return (
    <main className="bg-canvas text-ink">
      <section className="site-section-compact border-b border-line" aria-labelledby="model-title">
        <div className="site-container">
          <Link href="/products/pulse-oximeter#pulse-oximeter-models" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            <span aria-hidden="true" className="mr-2">←</span> Back to Model Finder
          </Link>
          <div className="mt-3 grid items-start gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12">
            <div className="min-w-0 lg:col-start-2 lg:row-start-1">
              <p className="text-sm font-semibold text-brand-800">{appearanceSeries}</p>
              <h1 id="model-title" className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {model} Fingertip Pulse Oximeter
              </h1>
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <ModelPhotoGallery key={model} model={model} photos={photos} />
            </div>
            <div className="min-w-0 lg:col-start-2 lg:row-start-2">
              <dl className="divide-y divide-line border-y border-line text-sm">
                {configuration.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[2fr_3fr] gap-3 py-2.5">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-copy">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={getPulseOximeterInquiryHref(model, "sample")} className="button-primary">
                  Request a Sample
                </Link>
                <Link href={getPulseOximeterInquiryHref(model)} className="button-secondary">
                  Inquire About {model}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="site-container py-8 sm:py-10">
        <ProductSpecifications
          id="technical-specifications"
          title="Product Specifications"
          groups={[{ title: "Fingertip Specifications", rows: specificationRows }]}
        />
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href="/manufacturing-quality#model-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            View Regulatory Documents
          </Link>
          <Link href={expandedProjectWorkflowHref} scroll={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            View OEM Customization Process
          </Link>
        </div>
      </section>
    </main>
  );
}
