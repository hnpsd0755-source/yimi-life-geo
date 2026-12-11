import type { Metadata } from "next";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { notFound } from "next/navigation";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { clinicalThermometersHref, getThermometerDetailHref, thermometerModels } from "@/data/thermometerModels";

type Props = { params: Promise<{ model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return thermometerModels.map(({ model }) => ({ model: model.toLowerCase() }));
}

function getModel(slug: string) {
  const selected = thermometerModels.find(({ model }) => model.toLowerCase() === slug);
  if (!selected) notFound();
  return selected;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model, type, description, photos } = getModel((await params).model);
  const title = `${model} ${type} | YimiLife`;
  const url = siteUrl(getThermometerDetailHref(model));

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [photos[0].src] },
  };
}

export default async function ThermometerDetailPage({ params }: Props) {
  const { model, type, description, photos } = getModel((await params).model);
  const inquiryHref = getProductInquiryHref("wearable-temperature-patch", model);

  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={`${model} ${type}`}
        description={description}
        media={<ModelPhotoGallery key={model} model={model} photos={photos} />}
      >
        <Link href={inquiryHref} className="button-primary">Request Product Information</Link>
        <Link href={clinicalThermometersHref} className="button-secondary">View All Thermometers</Link>
      </ProductPageHero>
      <div className="site-section-compact site-container grid gap-4 sm:grid-cols-2 sm:gap-5">
        <CapabilityCard
          as="section"
          heading="h2"
          titleId="thermometer-documents"
          title="Specifications & Market Documents"
          description={`Tell us your destination market when requesting the ${model} specifications and applicable documents.`}
        />
        <CapabilityCard
          as="section"
          heading="h2"
          titleId="thermometer-oem"
          title="OEM/ODM Projects"
          description="Share your estimated order quantity and branding requirements."
        >
          <Link href="/oem-odm" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View OEM/ODM Services</Link>
        </CapabilityCard>
      </div>
    </main>
  );
}
