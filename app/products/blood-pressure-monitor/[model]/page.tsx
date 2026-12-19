import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { relatedModels } from "@/data/relatedProducts";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getProductInquiryHref } from "@/data/productInquiries";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { ProductDetailIntro, RelatedProducts } from "@/components/products/ProductTemplates";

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
  const description = `See the ${model} upper-arm blood pressure monitor from three angles. ${detail}. View shared specifications or request a private-label quote.`;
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

  const gallery = (
    <>
      <ModelPhotoGallery key={model} model={model} photos={photos} />
      {model === "YP7202" && <p className="mt-2 text-sm text-copy">The display is lit in these photos.</p>}
      <Link href="/products/blood-pressure-monitor#cuff-options" className="text-link mt-1 gap-2">Standard &amp; Optional Cuff Sizes <span aria-hidden="true">→</span></Link>
    </>
  );
  const quote = getProductInquiryHref("blood-pressure-monitor", model, "quote");

  return (
    <main className="bg-white text-ink">
      <ProductDetailIntro
        model={model}
        category={{ title: "Blood Pressure Monitors", href: "/products/blood-pressure-monitor" }}
        title={productName}
        description={detail + "."}
        gallery={gallery}
        specificationsHref="/products/blood-pressure-monitor#bp-specification"
        quote={quote}
        sample={getProductInquiryHref("blood-pressure-monitor", model, "sample")}
        documents={{ href: "/products/blood-pressure-monitor#model-documents", kind: "shared" }}
      />
      <RelatedProducts>
        {relatedModels(bloodPressureMonitorModels, model).map((item) => (
          <CompactLinkCard
            key={item.model}
            href={getBloodPressureMonitorDetailHref(item.model)}
            title={item.model + " · Upper-Arm Monitor"}
            description={item.detail}
            image={{ src: item.image, alt: "" }}
          />
        ))}
      </RelatedProducts>
    </main>
  );
}
