import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { getProductInquiryHref } from "@/data/productInquiries";
import { NebulizerProductCards } from "./NebulizerProductCards";
import { NebulizerSpecifications } from "./NebulizerSpecifications";

const canonical = siteUrl("/products/nebulizers");
const title = "YN10 Series Compressor Nebulizers | YimiLife";
const description = "Explore YimiLife YN10 compressor nebulizers, product photos, power options and shared aerosol specifications.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

export default function NebulizersPage() {
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title="YN10 Series Compressor Nebulizers"
        description="YN10 compressor nebulizers are available in AC 220 V / 50 Hz and AC 120 V / 60 Hz versions and include the SJIV-B nebulizer kit."
        image={{ src: "/products/nebulizers/setup.webp", alt: "YN10 compressor nebulizer with an air tube and medication cup" }}
      >
        <Link href={getProductInquiryHref("nebulizers")} className="button-primary">Request a Quote</Link>
        <Link href="#nebulizer-designs" className="button-secondary">View Products</Link>
      </ProductPageHero>

      <NebulizerProductCards />
      <NebulizerSpecifications />
    </main>
  );
}
