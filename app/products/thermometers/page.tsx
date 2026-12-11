import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/ProductCard";
import { getProductInquiryHref } from "@/data/productInquiries";
import { siteUrl } from "@/data/siteUrl";
import { clinicalThermometersCategory, clinicalThermometersHref, getThermometerDetailHref, thermometerModels } from "@/data/thermometerModels";

const title = "Clinical Thermometers | YimiLife OEM/ODM";
const description = "Explore YimiLife clinical thermometer products and request model information for your OEM/ODM project.";
const canonical = siteUrl(clinicalThermometersHref);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website" },
};

export default function ClinicalThermometersPage() {
  return (
    <main className="bg-white text-ink">
      <section className="border-b border-line bg-canvas py-10 sm:py-14" aria-labelledby="thermometers-title">
        <div className="site-container">
          <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-500" />
          <h1 id="thermometers-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{clinicalThermometersCategory}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-copy">Explore wearable thermometers for OEM/ODM projects.</p>
        </div>
      </section>
      <section className="site-section-compact site-container" aria-label="Thermometer models">
        <div className="grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
          {thermometerModels.map(({ model, type, description, photos }) => (
            <ProductCard
              key={model}
              title={`${model} ${type}`}
              description={description}
              heading="h2"
              image={{ src: photos[0].src, alt: photos[0].alt, sizes: "(min-width: 1100px) 502px, (min-width: 640px) 46vw, calc(100vw - 48px)" }}
              href={getThermometerDetailHref(model)}
              linkLabel="View Details"
              imageLinkLabel={`View details for ${model}`}
              inquiry={{ href: getProductInquiryHref("wearable-temperature-patch", model), label: "Request Information" }}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
