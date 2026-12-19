import { ProductSchema } from "@/components/products/CatalogSchema";
import { getProductInquiryHref } from "@/data/productInquiries";
import type { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { ProductHighlights } from "@/components/products/ProductHighlights";
import { ProductDetailIntro, ProductTrail, RelatedProducts } from "@/components/products/ProductTemplates";
import { ProductSpecifications, SpecificationSection } from "@/components/products/ProductSpecifications";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";

type WearableProductDetailProps = {
  model: "YS01" | "YW01";
  title: string;
  description: string;
  specifications: ComponentProps<typeof ProductSpecifications>["groups"];
  photo?: {
    src: string;
    alt: string;
  };
  children?: ReactNode;
};

export function WearableProductDetail({
  model,
  title,
  description,
  specifications,
  photo,
  children,
}: WearableProductDetailProps) {
  const wrist = model === "YW01";
  const category = {
    title: "Wearable", href: "/products/wearable-monitoring",
    parent: { title: "Pulse Oximeters", href: "/products/pulse-oximeter" },
  };
  const documents = getProductInquiryHref("pulse-oximeter", model, "documents");
  const quote = getPulseOximeterInquiryHref(model, "quote");
  const sample = getPulseOximeterInquiryHref(model, "sample");

  return (
    <main className="bg-white text-ink">
      <ProductSchema
        section="wearable" href={category.href + "/" + model.toLowerCase()} model={model}
        name={title} description={description} image={photo?.src}
      />
      {photo ? (
        <>
          <ProductDetailIntro
            model={model}
            category={category}
            title={title}
            description={description}
            gallery={
              <>
                <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-canvas">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    preload
                    sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, calc(100vw - 48px)"
                    className="object-contain p-4 mix-blend-multiply"
                  />
                </figure>
                {wrist && (
                  <nav aria-label="YW01 features" className="mt-2 flex flex-wrap justify-center gap-x-5">
                    <a className="text-link underline" href="#yw01-sensors">Finger Probe</a>
                    <a className="text-link underline" href="#yw01-records">Recording</a>
                    <a className="text-link underline" href="#yw01-sync">App Sync</a>
                  </nav>
                )}
              </>
            }
            highlights={wrist && <ProductHighlights label={model} highlights={[
              { text: "OLED display and Bluetooth 5.3 BLE." },
              { text: "Up to four recordings, up to 15 hours each." },
              { text: "Sync recordings to the YiMi Health app." },
            ]} />}
            quote={quote}
            sample={sample}
            documents={{ href: documents, kind: "request" }}
          />
          <SpecificationSection titleId="specification-title" title="Product Specifications">
            <ProductSpecifications id="technical-specifications" title={wrist ? "YW01 Specifications" : "YS01 Product Identification"} groups={specifications} />
          </SpecificationSection>
        </>
      ) : (
        <section className="site-container pt-2 sm:pt-4" aria-labelledby="model-title">
          <ProductTrail category={category} current={model} />
          <div className="mt-5 grid items-center gap-6 lg:mt-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <h1 id="model-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
              <p className="mt-3 max-w-xl text-base leading-7 text-copy sm:text-lg">{description}</p>
            </div>
            <div id="technical-specifications" className="scroll-mt-28 rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6">
              <h2 id="specification-title" className="scroll-mt-28 text-xl font-semibold tracking-tight">Specifications &amp; documents</h2>
              <p className="mt-2 text-sm leading-6 text-copy">Tell us your target market and which specifications or documents you need for your project.</p>
              <Link id="model-documents" href={documents} className="button-primary mt-4 scroll-mt-28">Request Documents</Link>
              <div className="mt-1 flex flex-wrap gap-x-5">
                <Link href={quote} className="text-link underline">Request a Quote</Link>
                <Link href={sample} className="text-link underline">Request a Sample</Link>
              </div>
            </div>
          </div>
        </section>
      )}
      {children}
      <RelatedProducts single title="Other Wearable Models">
        {wrist ? (
          <CompactLinkCard title="YS01 · Infant Pulse Oximeter" description="Foot-worn sensor for infants" href="/products/wearable-monitoring/ys01" />
        ) : (
          <CompactLinkCard title="YW01 · Wrist Pulse Oximeter" description="Wrist display with a wired finger probe" href="/products/wearable-monitoring/yw01"
            image={{ src: "/products/wearable/yw01-wrist-oximeter-with-probe.webp", alt: "" }} />
        )}
      </RelatedProducts>
    </main>
  );
}
