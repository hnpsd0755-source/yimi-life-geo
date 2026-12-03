import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = siteUrl("/products/nebulizers");
const title = "Nebulizers | YimiLife OEM/ODM Inquiries";
const description = "Explore nebulizer products and ask YimiLife about device configuration, accessories and private-label requirements.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const images = [
  { src: "/products/nebulizers/device.webp", alt: "Nebulizer front view", caption: "Device" },
  { src: "/products/nebulizers/side.webp", alt: "Nebulizer side view", caption: "Side View" },
];

export default function NebulizersPage() {
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title="Nebulizers"
        description="Discuss nebulizer configuration, accessories and private-label requirements for your market."
        image={{ src: "/products/nebulizers/setup.webp", alt: "Nebulizer shown with tubing and accessories" }}
      >
        <Link href={getProductInquiryHref("nebulizers")} className="button-primary">Ask About Nebulizers</Link>
      </ProductPageHero>

      <section className="site-container site-section-compact" aria-labelledby="nebulizer-views-title">
        <h2 id="nebulizer-views-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Product Views</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
          {images.map((image) => (
            <figure key={image.src} className="overflow-hidden rounded-xl border border-line">
              <div className="relative aspect-[4/3] bg-canvas sm:aspect-[16/10]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 600px, 44vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <figcaption className="border-t border-line px-4 py-3 text-sm font-semibold">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
