import { ProductCard } from "@/components/cards/ProductCard";
import { getNebulizerDetailHref, nebulizerDesigns, nebulizerModels } from "@/data/nebulizerModels";

export function NebulizerProductCards() {
  return (
    <>
      <span id="choose-nebulizer-model" className="block scroll-mt-28" />
      <span id="nebulizer-underside-views" className="block scroll-mt-28" />
      <div className="grid max-w-5xl gap-4 sm:grid-cols-2 lg:gap-5">
        {nebulizerDesigns.map(({ code, slug, label, dimensions, image }) => {
          const name = "YN10 " + label;
          const detailsHref = getNebulizerDetailHref(slug);
          const modelNumbers = nebulizerModels.filter(({ design }) => design.code === code).map(({ id }) => id);

          return (
            <ProductCard
              key={slug}
              title={name}
              description={"Compressor nebulizer with a housing measuring " + dimensions + "."}
              heading="h2"
              image={{ ...image, sizes: "(min-width: 1100px) 502px, (min-width: 640px) 46vw, calc(100vw - 48px)" }}
              href={detailsHref}
              linkLabel="View Details"
              linkAriaLabel={"View details for " + name}
              imageLinkLabel={"Open " + name + " product details"}
              inquiry={{ href: detailsHref + "#nebulizer-power-options", label: "Request a Quote", ariaLabel: "Request a quote for " + name }}
            >
              <p className="mt-2 text-sm font-semibold text-brand-800">{modelNumbers.join(" · ")}</p>
            </ProductCard>
          );
        })}
      </div>
    </>
  );
}
