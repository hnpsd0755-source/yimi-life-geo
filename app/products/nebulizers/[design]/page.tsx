import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { getNebulizerDetailHref, nebulizerDesigns, nebulizerModels } from "@/data/nebulizerModels";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { NebulizerSpecifications } from "../NebulizerSpecifications";

type Props = { params: Promise<{ design: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return nebulizerDesigns.map(({ slug }) => ({ design: slug }));
}

function getDesign(slug: string) {
  const design = nebulizerDesigns.find((item) => item.slug === slug);
  if (!design) notFound();
  return design;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { label, slug, image } = getDesign((await params).design);
  const title = `YN10 ${label} Compressor Nebulizer | YimiLife`;
  const description = `View the YimiLife YN10 ${label} compressor nebulizer, available power options, specifications and product photos.`;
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
    { label: "Side View", ...design.side },
    { label: "With Accessories", ...design.setup },
    { label: "Underside", ...design.underside },
  ];
  const powerVariants = nebulizerModels.filter((model) => model.design.code === design.code);

  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={`${name} Compressor Nebulizer`}
        description={`Housing dimensions (L × W × H) are ${design.dimensions}. Available in AC 220 V / 50 Hz and AC 120 V / 60 Hz versions.`}
        media={<ModelPhotoGallery key={design.slug} model={name} photos={photos} />}
      >
        <a href="#nebulizer-power-options" className="button-primary">Request a Quote</a>
        <a href="#nebulizer-specifications" className="button-secondary">View Specifications</a>
      </ProductPageHero>

      <section id="nebulizer-power-options" className="scroll-mt-28 border-b border-line bg-canvas" aria-labelledby="nebulizer-power-title">
        <div className="site-section-compact site-container">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
            <h2 id="nebulizer-power-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Power Options</h2>
            <Link href="/products/nebulizers#nebulizer-designs" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              View All Nebulizers
            </Link>
          </div>
          <p className="mt-2 text-sm leading-6 text-copy">Select a model number to request a quote.</p>
          <div className="mt-5 max-w-2xl overflow-hidden rounded-xl border border-line bg-white">
            <table className="w-full table-fixed text-left text-sm leading-6">
              <caption className="sr-only">{name} model numbers by power supply</caption>
              <thead className="bg-brand-500 text-ink">
                <tr>
                  <th scope="col" className="px-4 py-2.5 sm:px-5">Power Supply</th>
                  <th scope="col" className="px-4 py-2.5 sm:px-5">Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {powerVariants.map(({ id, power }) => (
                  <tr key={id}>
                    <th scope="row" className="px-4 py-2 font-medium sm:px-5">{power.label}</th>
                    <td className="px-4 sm:px-5">
                      <Link
                        href={getProductInquiryHref("nebulizers", id)}
                        aria-label={`Request a quote for ${id}`}
                        className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4"
                      >
                        {id}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <NebulizerSpecifications />
    </main>
  );
}
