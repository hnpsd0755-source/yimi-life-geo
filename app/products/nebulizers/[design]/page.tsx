import { ProductSchema } from "@/components/products/CatalogSchema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailIntro, RelatedProducts } from "@/components/products/ProductTemplates";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { SharedSpecificationBookmarks } from "@/components/products/SharedSpecificationBookmarks";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { getNebulizerDetailHref, nebulizerDesigns, nebulizerModels, nebulizerPowerOptions } from "@/data/nebulizerModels";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { NebulizerBoxContents } from "../NebulizerSpecifications";

type Props = { params: Promise<{ design: string }> };

export const dynamicParams = false;
const sharedSpecs = "/products/nebulizers#nebulizer-specifications";

export function generateStaticParams() {
  return nebulizerDesigns.map(({ slug }) => ({ design: slug }));
}

function getDesign(slug: string) {
  const design = nebulizerDesigns.find((item) => item.slug === slug);
  if (!design) notFound();
  return design;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code, label, slug, image, dimensions } = getDesign((await params).design);
  const title = `YN10 ${label} Compressor Nebulizer | YimiLife`;
  const description = code === "A"
    ? `The YN10 Design A compressor nebulizer measures ${dimensions}. Choose a 220 V/50 Hz or 120 V/60 Hz model for your target market.`
    : `The YN10 Design B compressor nebulizer features a gray lower housing and measures ${dimensions}. Available in 220 V/50 Hz and 120 V/60 Hz versions.`;
  const url = siteUrl(getNebulizerDetailHref(slug));

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [image.src] },
  };
}

export default async function NebulizerDetailPage({ params }: Props) {
  const design = getDesign((await params).design);
  const name = `YN10 ${design.label}`;
  const photos = [
    { label: "Main View", ...design.image },
    { label: "With Accessories", ...design.setup },
    { label: "Side View", ...design.side },
    { label: "Underside", ...design.underside },
  ];
  const powerVariants = nebulizerModels.filter((model) => model.design.code === design.code);

  const productName = name + " Compressor Nebulizer";
  const description = "Housing dimensions (L × W × H) are " + design.dimensions + ". Choose the power supply for your market.";
  return (
    <main className="bg-white text-ink">
      <ProductSchema
        section="nebulizer" href={getNebulizerDetailHref(design.slug)} design={name}
        name={productName} image={design.image.src} variants={powerVariants}
        description={description}
      />
      <SharedSpecificationBookmarks href={sharedSpecs} aliases={{
        "nebulizer-specifications": sharedSpecs,
        "nebulizer-specifications-title": sharedSpecs,
        "nebulizer-bench-note": "/products/nebulizers#nebulizer-bench-note",
      }} />
      <ProductDetailIntro
        model={name}
        category={{ title: "Nebulizers", href: "/products/nebulizers" }}
        title={productName}
        description={description}
        gallery={<>
          <ModelPhotoGallery key={design.slug} model={name} photos={photos} />
          <a href="#nebulizer-box-title" className="text-link mt-1 gap-2">What’s in the Box <span aria-hidden="true">↓</span></a>
        </>}
        quoteLabel="Select Power Supply"
        quote="#nebulizer-power-options"
        specificationsHref={sharedSpecs}
        specificationsLabel="View Shared Specifications"
      />

      <section id="nebulizer-power-options" className="scroll-mt-28 border-b border-line bg-canvas" aria-labelledby="nebulizer-power-title">
        <div className="site-section-compact site-container">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
            <h2 id="nebulizer-power-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Power Options</h2>
            <Link href="/products/nebulizers#nebulizer-designs" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              View All Nebulizers
            </Link>
          </div>
          <p className="mt-2 text-sm leading-6 text-copy">Choose the voltage and frequency for your market. The form will include the selected model.</p>
          <div id="model-documents" className="mt-5 scroll-mt-28 max-sm:[&_th]:px-2 max-sm:[&_td]:px-2 [&_tbody_tr]:align-middle">
            <SpecificationTable
              title={`${name} model numbers by power supply`}
              columns={["Model & Power", "Requests"]}
              rows={powerVariants.map(({ id, power }) => ({
                key: id,
                label: (
                  <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-6">
                    <strong className="whitespace-nowrap">{id}</strong>
                    <span className="font-normal text-copy">{power.label.replace(" Hz", "\u00a0Hz")}</span>
                  </div>
                ),
                values: [
                  <div key={id} className="flex flex-col gap-x-5 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link href={getProductInquiryHref("nebulizers", id, "quote")} aria-label={`Request a quote for ${id}`} className="button-primary max-sm:px-2!">
                      Request a Quote
                    </Link>
                    <Link href={getProductInquiryHref("nebulizers", id, "documents")} aria-label={`Request documents for ${id}`} className="text-link justify-center underline">
                      Request Documents
                    </Link>
                  </div>,
                ],
              }))}
            />
          </div>
        </div>
      </section>

      <section className="site-container pt-8 sm:pt-12" aria-labelledby="nebulizer-box-title">
        <h2 id="nebulizer-box-title" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">What’s in the Box</h2>
        <NebulizerBoxContents />
      </section>
      <RelatedProducts single>
        {nebulizerDesigns.filter((item) => item.slug !== design.slug).map((item) => (
          <CompactLinkCard key={item.slug} title={"YN10 · " + item.label}
            description={item.dimensions + " · " + nebulizerPowerOptions.map(({ label }) => label).join(" or ")}
            image={item.image} href={getNebulizerDetailHref(item.slug)} />
        ))}
      </RelatedProducts>
    </main>
  );
}
