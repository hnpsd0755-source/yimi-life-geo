import { breadcrumbs } from "@/data/breadcrumbs";
import { getBuyingGuideHref, pulseOximeterBuyingGuides } from "@/data/pulseOximeterBuyingGuides";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import { InsightsFeed, relatedResources } from "./InsightsFeed";

const title = "Insights for Medical Device Buyers | YimiLife";
const description =
  "Explore medical device buying guides on FDA 510(k) verification, pulse oximeter manufacturing, minimum order quantities, lead times and OEM customization.";
const url = siteUrl("/resources");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "YimiLife", type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage", "@id": url + "#webpage", url,
  name: "Insights for Medical Device Buyers",
  description,
  publisher: { "@id": siteUrl("/#organization") },
  isPartOf: { "@id": siteUrl("/#website") },
  breadcrumb: breadcrumbs([{ name: "Insights", href: url }]),
  mainEntity: {
    "@type": "ItemList", "@id": url + "#buying-guides", name: "Buying Guides",
    numberOfItems: pulseOximeterBuyingGuides.length,
    itemListElement: pulseOximeterBuyingGuides.map(({ slug, title }, index) => {
      const href = getBuyingGuideHref(slug);
      return {
        "@type": "ListItem", position: index + 1, name: title, url: siteUrl(href),
        item: { "@id": siteUrl(href + "#article") },
      };
    }),
  },
  relatedLink: relatedResources.map(({ href }) => siteUrl(href)),
};

export default function InsightsPage() {
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="site-container pt-9 pb-5 sm:pt-12 sm:pb-7" aria-labelledby="insights-title">
        <div className="border-l-4 border-brand-500 pl-4 sm:pl-5">
          <h1 id="insights-title" className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            Insights for Medical Device Buyers
          </h1>
          <p className="mt-2 text-base leading-6 text-copy">Practical guides and resources for medical device brands and distributors.</p>
        </div>
      </section>
      <InsightsFeed />
    </main>
  );
}
