import { ProductSchema } from "@/components/products/CatalogSchema";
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

const modelCopy = {
  YT101: {
    heading: "YT101 Compact Wearable Temperature Patch",
    description: "The YT101 is a compact, lightweight wearable temperature patch designed for comfortable, continuous underarm temperature monitoring.",
  },
  YT102: {
    heading: "YT102 Temperature Patch with Extended Probe",
    description: "The YT102 wearable temperature patch features an extended probe for underarm monitoring, with a first stable reading in 60 seconds and easier handling.",
  },
  YT103: {
    heading: "YT103 Temperature Patch with OLED Display",
    description: "The YT103 wearable temperature patch features an extended probe and a 0.69-inch OLED display. Measure and read temperature without a phone or base unit.",
  },
};

function getModel(slug: string) {
  const selected = thermometerModels.find(({ model }) => model.toLowerCase() === slug);
  if (!selected) notFound();
  return selected;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model, photos } = getModel((await params).model);
  const { heading, description } = modelCopy[model];
  const title = `${heading} | YimiLife`;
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
      <ProductSchema
        section="thermometer" href={getThermometerDetailHref(model)} model={model}
        name={modelCopy[model].heading} description={description} image={photos[0].src}
        properties={{ "First stable reading": firstReadingSeconds + " seconds" }}
      />
      <ThermometerIntro key={model}
        model={model}
        category={{ title: clinicalThermometersCategory, href: clinicalThermometersHref }}
        title={modelCopy[model].heading}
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
