import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModelRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getProductInquiryHref } from "@/data/productInquiries";
import { specifications } from "../specifications";

type Props = { params: Promise<{ model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return bloodPressureMonitorModels.map(({ model }) => ({ model: model.toLowerCase() }));
}

function getModel(slug: string) {
  const selected = bloodPressureMonitorModels.find(({ model }) => model.toLowerCase() === slug);
  if (!selected) notFound();
  return selected;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model, detail, image } = getModel((await params).model);
  const title = `${model} Upper-Arm Blood Pressure Monitor | YimiLife`;
  const description = `Review the ${model} upper-arm blood pressure monitor. ${detail}. See the cuff options, shared specification and model documentation.`;
  const url = getBloodPressureMonitorDetailHref(model);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [image] },
  };
}

export default async function BloodPressureMonitorDetailPage({ params }: Props) {
  const { model, detail, image } = getModel((await params).model);
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={`${model} Upper-Arm Blood Pressure Monitor`}
        description={`${detail}. Uses oscillometric measurement and the shared upper-arm specification below.`}
        image={{ src: image, alt: `YimiLife ${model} upper-arm blood pressure monitor` }}
      >
        <Link href={getProductInquiryHref("blood-pressure-monitor", model)} className="button-primary">Ask About {model}</Link>
        <Link href="/products/blood-pressure-monitor#bp-platforms" className="button-secondary">Compare Models</Link>
      </ProductPageHero>
      <section className="site-section-compact site-container" aria-labelledby="specification-title">
        <h2 id="specification-title" className="mb-4 text-3xl font-semibold tracking-tight">Product Specifications</h2>
        <ProductSpecifications id="technical-specifications" title="Shared Upper-Arm Specification" groups={specifications} expanded />
      </section>
      <section className="border-y border-line bg-canvas" aria-labelledby="model-documents">
        <div className="site-container py-7">
          <h2 id="model-documents" className="scroll-mt-28 text-xl font-semibold tracking-tight">Model Documentation</h2>
          <p className="mt-2 text-sm leading-6 text-copy">The records below list {model}. Ask which documents apply to your brand and destination market.</p>
          <ModelRegulatoryLinks model={model} />
          <div className="flex flex-wrap gap-x-5">
            <Link href="/oem-odm#existing-model-oem" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM Customization</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
