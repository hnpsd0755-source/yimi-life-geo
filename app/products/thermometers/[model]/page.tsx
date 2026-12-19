import type { Metadata } from "next";
import { RelatedProducts } from "@/components/products/ProductTemplates";
import { ProductHighlights } from "@/components/products/ProductHighlights";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { SpecificationSection, SpecificationTable } from "@/components/products/ProductSpecifications";
import { notFound } from "next/navigation";
import { ThermometerIntro } from "./ThermometerIntro";
import { siteUrl } from "@/data/siteUrl";
import { relatedModels } from "@/data/relatedProducts";
import { clinicalThermometersCategory, clinicalThermometersHref, getThermometerDetailHref, thermometerModels } from "@/data/thermometerModels";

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
  const { model, type, description, photos, design, motif, firstReadingSeconds, standalone } = getModel((await params).model);

  return (
    <main className="bg-white text-ink">
      <ThermometerIntro key={model}
        model={model}
        category={{ title: clinicalThermometersCategory, href: clinicalThermometersHref }}
        title={model + " " + type}
        description={description}
        photos={photos}
        fullSize={standalone}
        highlights={<ProductHighlights label={model} highlights={[
          { text: model === "YT101" ? "The contact surface sits on the back of the patch." : "The contact sits at the tip of the extended probe." },
          { text: `First stable reading in ${firstReadingSeconds} seconds.` },
          { text: standalone ? "Read the temperature on the device without a base unit or smartphone app." : "No standalone temperature display." },
        ]} />}
      />
      <SpecificationSection titleId="specification-title" title="Product Specifications">
        <div id="technical-specifications" className="scroll-mt-28">
          <SpecificationTable title={model + " configuration"} columns={["Feature", model]} rows={[
            { key: "design", label: "Design", values: [design] },
            ...(motif ? [{ key: "motif", label: "Motif", values: [motif] }] : []),
            { key: "type", label: "Product type", values: [type] },
            { key: "reading", label: "Time to first stable reading", values: [firstReadingSeconds + " seconds"] },
            { key: "standalone", label: "Standalone measurement and display", values: [standalone ? "Yes" : "No"] },
          ]} />
        </div>
      </SpecificationSection>
      <RelatedProducts>
        {relatedModels(thermometerModels, model).map((item) => (
          <CompactLinkCard key={item.model} title={item.model + " · " + (item.standalone ? "Extended probe" : item.design)}
            description={`First stable reading in ${item.firstReadingSeconds} s. ${item.standalone ? "Standalone OLED display." : "No standalone display."}`}
            href={getThermometerDetailHref(item.model)} image={{ src: item.photos[0].src, alt: item.photos[0].alt }} />
        ))}
      </RelatedProducts>
    </main>
  );
}
