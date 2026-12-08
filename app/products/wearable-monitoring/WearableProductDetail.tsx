import type { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";

type WearableProductDetailProps = {
  model: "YS01" | "YW01";
  title: string;
  description: string;
  specifications: ComponentProps<typeof ProductSpecifications>["groups"];
  photo?: {
    src: string;
    alt: string;
    reference?: { label: string; href: string };
  };
  children: ReactNode;
};

export function WearableProductDetail({
  model,
  title,
  description,
  specifications,
  photo,
  children,
}: WearableProductDetailProps) {
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title={title}
        description={description}
        media={
          <figure className="grid aspect-[16/10] grid-rows-[minmax(0,1fr)_auto] place-items-center overflow-hidden rounded-2xl border border-line bg-canvas">
            {photo ? (
              <>
                <div className="relative size-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    preload
                    unoptimized={Boolean(photo.reference)}
                    sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, calc(100vw - 48px)"
                    className="object-contain p-4 mix-blend-multiply"
                  />
                </div>
                {photo.reference && (
                  <figcaption className="w-full border-t border-line bg-white px-3 py-2 text-sm text-copy">
                    Layout reference only.{" "}
                    <a href={photo.reference.href} className="font-semibold text-brand-800 underline underline-offset-4">{photo.reference.label}</a>
                  </figcaption>
                )}
              </>
            ) : (
              <p className="px-4 text-center text-sm font-medium text-copy">{model} product photography pending</p>
            )}
          </figure>
        }
      >
        <Link href={getPulseOximeterInquiryHref(model)} className="button-primary">Ask About {model}</Link>
        <a href="#specification-title" className="button-secondary">View Specifications</a>
        <Link href="/products/wearable-monitoring#wearable-pulse-oximeters" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Wearable Pulse Oximeters</Link>
      </ProductPageHero>

      <section className="site-section-compact site-container" aria-labelledby="specification-title">
        <h2 id="specification-title" className="mb-4 scroll-mt-28 text-3xl font-semibold tracking-tight">Product Specifications</h2>
        <ProductSpecifications id="technical-specifications" title={`${model} Specification`} groups={specifications} expanded />
      </section>

      {children}
    </main>
  );
}
