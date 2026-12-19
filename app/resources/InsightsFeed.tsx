import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { InsightCard } from "@/components/cards/InsightCard";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getBuyingGuideHref, pulseOximeterBuyingGuides } from "@/data/pulseOximeterBuyingGuides";

export const relatedResources = [
  { title: "Fingertip Pulse Oximeter MOQ & Lead Times", href: "/manufacturing-quality#ordering-terms" },
  { title: "OEM Customization Process", href: expandedProjectWorkflowHref },
  { title: "PulseMatrix™ Signal Platform", href: "/technology" },
  { title: "YW01 Wrist Pulse Oximeter Specifications", href: "/products/wearable-monitoring/yw01#specification-title" },
];

export function InsightsFeed() {
  return (
    <>
      {pulseOximeterBuyingGuides.length > 0 && (
        <section id="buying-guides" aria-labelledby="buying-guides-title" className="site-container scroll-mt-28 pb-9 sm:pb-12">
          <h2 id="buying-guides-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Buying Guides</h2>
          <ul id="insights-topics" role="list" className="site-card-grid mt-5 sm:grid-cols-2">
            {pulseOximeterBuyingGuides.map(({ slug, title, description, image }) => (
              <li key={slug} className="min-w-0">
                <InsightCard
                  title={title}
                  description={description}
                  href={getBuyingGuideHref(slug)}
                  image={image.src}
                  imageAlt={image.alt}
                  containImage={image.fit === "contain"}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="related-resources-title" className="border-t border-line bg-canvas">
        <div className="site-container py-8 sm:py-10">
          <h2 id="related-resources-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Related Resources</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {relatedResources.map((resource) => <CompactLinkCard key={resource.href} {...resource} />)}
          </div>
        </div>
      </section>
    </>
  );
}
