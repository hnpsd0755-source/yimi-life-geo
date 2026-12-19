import Image from "next/image";
import Link from "next/link";
import { nebulizerDesigns, nebulizerModels, nebulizerPowerOptions } from "@/data/nebulizerModels";
import { getProductInquiryHref } from "@/data/productInquiries";

export function NebulizerDesignComparison() {
  return (
    <section id="nebulizer-designs" className="scroll-mt-28 border-b border-line bg-canvas" aria-labelledby="nebulizer-designs-title">
      <span id="choose-nebulizer-model" className="block scroll-mt-28" />
      <div className="site-container site-section-compact">
        <div className="mx-auto max-w-4xl">
          <h2 id="nebulizer-designs-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Designs &amp; Power Options</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
            {nebulizerDesigns.map(({ code, label, dimensions, image }) => (
              <article key={code} className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="relative aspect-[6/5] bg-slate-50">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 440px, calc((100vw - 60px) / 2)"
                    className="object-cover mix-blend-multiply"
                  />
                </div>
                <div className="border-t border-line p-3 sm:p-5">
                  <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{label}</h3>
                  <dl className="mt-1 text-xs leading-5 sm:text-sm sm:leading-6">
                    <dt className="text-copy">Housing Dimensions (L × W × H)</dt>
                    <dd className="font-medium">{dimensions}</dd>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white sm:mt-5">
            <table className="w-full table-fixed text-left text-sm leading-6" aria-describedby="nebulizer-quote-help">
              <caption className="px-3 py-3 text-left font-semibold sm:px-5">
                Model Numbers by Power Supply
                <span id="nebulizer-quote-help" className="mt-0.5 block text-xs font-normal text-copy sm:text-sm">
                  Click a model number to request a quote.
                </span>
              </caption>
              <colgroup>
                <col className="w-[44%]" />
                <col />
                <col />
              </colgroup>
              <thead className="border-y border-line bg-slate-50">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-semibold sm:px-5">Power Supply</th>
                  {nebulizerDesigns.map(({ code, label }) => (
                    <th key={code} scope="col" className="px-1.5 py-2.5 text-center font-semibold sm:px-4">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {nebulizerPowerOptions.map((power) => (
                  <tr key={power.code}>
                    <th scope="row" className="px-3 py-2.5 font-medium sm:px-5">{power.label}</th>
                    {nebulizerModels.filter((model) => model.power.code === power.code).map(({ id }) => (
                      <td key={id} className="px-1.5 text-center sm:px-4">
                        <Link
                          href={getProductInquiryHref("nebulizers", id, "quote")}
                          aria-label={`Request a quote for ${id}`}
                          className="inline-flex min-h-11 items-center justify-center font-semibold text-brand-800 underline decoration-brand-700/50 underline-offset-4 hover:text-brand-900"
                        >
                          {id}
                        </Link>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <details id="nebulizer-underside-views" className="group mt-5 max-w-2xl scroll-mt-28 overflow-hidden rounded-xl border border-line bg-white">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-brand-800 hover:bg-canvas focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
              View Underside Photos
              <span aria-hidden="true" className="size-2 -translate-y-0.5 rotate-45 border-r border-b border-current group-open:translate-y-0.5 group-open:rotate-225" />
            </summary>
            <div className="grid grid-cols-2 gap-3 border-t border-line p-3 sm:gap-4 sm:p-4">
              {nebulizerDesigns.map(({ code, label, underside }) => (
                <figure key={code} className="overflow-hidden rounded-lg border border-line">
                  <div className="relative aspect-square bg-slate-50">
                    <Image
                      src={underside.src}
                      alt={underside.alt}
                      fill
                      sizes="(min-width: 768px) 315px, 42vw"
                      className="object-contain mix-blend-multiply"
                    />
                  </div>
                  <figcaption className="border-t border-line px-3 py-2 text-sm font-semibold">{label}</figcaption>
                </figure>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
