import { ProductModelGrid } from "@/components/products/ProductTemplates";
import { getNebulizerDetailHref, nebulizerDesigns, nebulizerModels } from "@/data/nebulizerModels";

export function NebulizerProductCards() {
  return (
    <>
      <span id="choose-nebulizer-model" className="block scroll-mt-28" />
      <span id="nebulizer-underside-views" className="block scroll-mt-28" />
      <ProductModelGrid models={nebulizerDesigns.map(({ code, slug, label, dimensions, image }) => {
        const href = getNebulizerDetailHref(slug);
        const variants = nebulizerModels.filter(({ design }) => design.code === code);
        return {
          model: "YN10 " + label,
          description: <>
            <p>{dimensions}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4">
              {variants.map(({ id, power }) => (
                <div key={id} className="contents">
                  <dt className="font-semibold text-ink">{id}</dt>
                  <dd>{power.label}</dd>
                </div>
              ))}
            </dl>
          </>,
          quoteLabel: "Select Power Supply",
          image: image.src, alt: image.alt, href, quote: href + "#nebulizer-power-options",
        };
      })} />
    </>
  );
}
