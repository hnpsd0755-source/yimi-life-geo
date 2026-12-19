import { ProductSchema } from "@/components/products/CatalogSchema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { ProductDetailIntro, RelatedProducts } from "@/components/products/ProductTemplates";
import { ProductHighlights } from "@/components/products/ProductHighlights";
import { SpecificationSection, SpecificationTable } from "@/components/products/ProductSpecifications";
import { SharedSpecificationBookmarks } from "@/components/products/SharedSpecificationBookmarks";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { handheldDetailHref, handheldPulseOximeterModels, handheldRuntimeConditions } from "@/data/handheldPulseOximeters";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { siteUrl } from "@/data/siteUrl";

type Props = { params: Promise<{ model: string }> };
export const dynamicParams = false;
const sharedSpecs = "/products/handheld-pulse-oximeter#handheld-specifications";

export function generateStaticParams() {
  return handheldPulseOximeterModels.map(({ model }) => ({ model: model.toLowerCase() }));
}

function getModel(slug: string) {
  const item = handheldPulseOximeterModels.find(({ model }) => model.toLowerCase() === slug);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model, display, image } = getModel((await params).model);
  const title = model + " Handheld Pulse Oximeter | YimiLife";
  const description = "Review the " + model + " handheld pulse oximeter with a " + display + " display and an external finger sensor.";
  const url = siteUrl(handheldDetailHref(model));
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: [image] } };
}

export default async function HandheldDetailPage({ params }: Props) {
  const { model, image, display, enclosure, batteryLife } = getModel((await params).model);
  const productName = model + " Handheld Pulse Oximeter";
  const description = "A " + display + " display shows SpO₂ and pulse rate readings from an external finger sensor.";
  return (
    <main className="bg-white text-ink">
      <ProductSchema
        section="handheld" href={handheldDetailHref(model)} model={model}
        name={productName} image={image}
        description={description}
        properties={{ Display: display, Enclosure: enclosure }}
      />
      <SharedSpecificationBookmarks href={sharedSpecs} />
      <ProductDetailIntro
        model={model}
        category={{
          title: "Handheld", href: "/products/handheld-pulse-oximeter",
          parent: { title: "Pulse Oximeters", href: "/products/pulse-oximeter" },
        }}
        title={productName}
        description={description}
        gallery={<ModelPhotoGallery model={model} fullSize photos={[
          { label: "With sensor", src: image, alt: model + " with external finger sensor" },
          { label: "Front view", src: `/products/Pulse_oxmeter_1203/${model}/${model.toLowerCase()}-top-v01.png`, alt: model + " display and controls" },
        ]} />}
        highlights={<ProductHighlights label={model} highlights={[
          { emphasis: batteryLife, text: "of battery runtime under the test conditions below." },
          { text: "External sensor with a DB9 connection." },
          { text: "Powered by four 1.5 V AA batteries." },
        ]} />}
        quote={getPulseOximeterInquiryHref(model, "quote")}
        specificationsHref={sharedSpecs}
        specificationsLabel="View Shared Specifications"
        sample={getPulseOximeterInquiryHref(model, "sample")}
        documents={{ href: "/products/handheld-pulse-oximeter#model-documents", kind: "shared" }}
      />
      <SpecificationSection titleId="model-configuration-title" title="Model Configuration">
        <SpecificationTable title={model + " configuration"} columns={["Feature", model]} rows={[
          { key: "display", label: "Display", values: [display] },
          { key: "housing", label: "Housing", values: [enclosure] },
          { key: "runtime", label: "Battery runtime", values: [batteryLife] },
        ]} note={{ id: "runtime-conditions", text: handheldRuntimeConditions }} />
      </SpecificationSection>
      <RelatedProducts single>
        {handheldPulseOximeterModels.filter((item) => item.model !== model).map((item) => (
          <CompactLinkCard key={item.model} title={item.model + " · " + item.display}
            href={handheldDetailHref(item.model)} description={item.enclosure + " housing · External finger sensor"} image={{ src: item.image, alt: "" }} />
        ))}
      </RelatedProducts>
    </main>
  );
}
