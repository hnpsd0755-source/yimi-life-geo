import type { Metadata } from "next";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { notFound } from "next/navigation";
import { ModelRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getProductInquiryHref } from "@/data/productInquiries";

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
  const description = `See the ${model} upper-arm blood pressure monitor from three angles. ${detail}. Review cuff options and request a private-label quote.`;
  const url = getBloodPressureMonitorDetailHref(model);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [image] },
  };
}

export default async function BloodPressureMonitorDetailPage({ params }: Props) {
  const { model, detail, image, frontImage, sideImage } = getModel((await params).model);
  const productName = `${model} Upper-Arm Blood Pressure Monitor`;
  const photos = [
    { label: "Main View", src: image, alt: `${productName} at an angle` },
    { label: "Front View", src: frontImage, alt: `${model} display and front-panel controls` },
    { label: "Side Angle", src: sideImage, alt: `${model} monitor housing from the side` },
  ];

  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={productName}
        description={`${detail}.`}
        media={<ModelPhotoGallery key={model} model={model} photos={photos} />}
      >
        <Link href={getProductInquiryHref("blood-pressure-monitor", model)} className="button-primary">Request a Quote</Link>
        <Link href="/products/blood-pressure-monitor#bp-specification" className="button-secondary">View Specifications</Link>
      </ProductPageHero>
      <div className="site-section-compact site-container grid gap-4 md:grid-cols-2 lg:gap-5">
        <CapabilityCard
          id="technical-specifications"
          as="section"
          heading="h2"
          titleId="specification-title"
          title="Cuff Sizes"
          description="Choose a cuff for a 22–32 cm or 22–36 cm arm circumference. Include your preferred size when requesting a sample or quote."
        />
        <CapabilityCard
          id="model-documents"
          as="section"
          heading="h2"
          titleId="model-documentation-title"
          title="Model Documentation"
          description={`The records below list ${model}. Ask which documents apply to your brand and destination market.`}
        >
          <ModelRegulatoryLinks model={model} />
        </CapabilityCard>
      </div>
      <nav className="border-t border-line bg-canvas" aria-label="More blood pressure monitor resources">
        <div className="site-container flex flex-wrap gap-x-6 gap-y-1 py-4">
          <Link href="/products/blood-pressure-monitor#bp-platforms" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Compare All Blood Pressure Monitors</Link>
          <Link href="/oem-odm#existing-model-oem" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM Customization</Link>
        </div>
      </nav>
    </main>
  );
}
