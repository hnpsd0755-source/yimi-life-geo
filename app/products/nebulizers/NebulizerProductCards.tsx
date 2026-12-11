import { ProductCard } from "@/components/cards/ProductCard";
import { getNebulizerDetailHref, nebulizerDesigns } from "@/data/nebulizerModels";

export function NebulizerProductCards() {
  return (
    <section id="nebulizer-designs" className="site-section-compact site-container scroll-mt-28" aria-labelledby="nebulizer-designs-title">
      <span id="choose-nebulizer-model" className="block scroll-mt-28" />
      <span id="nebulizer-underside-views" className="block scroll-mt-28" />
      <h2 id="nebulizer-designs-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">YN10 Models</h2>
      <div className="mt-5 grid max-w-4xl gap-4 sm:grid-cols-2 lg:gap-5">
        {nebulizerDesigns.map(({ slug, label, dimensions, image }) => {
          const name = `YN10 ${label}`;
          const detailsHref = getNebulizerDetailHref(slug);

          return (
            <ProductCard
              key={slug}
              title={name}
              description={dimensions}
              heading="h3"
              image={{ ...image, sizes: "(min-width: 1024px) 440px, (min-width: 640px) 50vw, calc(100vw - 48px)" }}
              href={detailsHref}
              linkLabel="View Details"
              linkAriaLabel={`View details for ${name}`}
              imageLinkLabel={`Open ${name} product details`}
              inquiry={{ href: `${detailsHref}#nebulizer-power-options`, label: "Request a Quote", ariaLabel: `Request a quote for ${name}` }}
            />
          );
        })}
      </div>
    </section>
  );
}
