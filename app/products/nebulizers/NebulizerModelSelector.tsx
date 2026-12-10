"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nebulizerDesigns, nebulizerModels, nebulizerPowerOptions } from "@/data/nebulizerModels";
import { getProductInquiryHref } from "@/data/productInquiries";

type DesignCode = (typeof nebulizerDesigns)[number]["code"];
type PowerCode = (typeof nebulizerPowerOptions)[number]["code"];

const optionClass = "block h-full overflow-hidden rounded-xl border border-line bg-white text-ink transition-colors hover:border-brand-600 peer-checked:border-brand-700 peer-checked:ring-1 peer-checked:ring-brand-700 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand-700";

export function NebulizerModelSelector() {
  const [designCode, setDesignCode] = useState<DesignCode>();
  const [powerCode, setPowerCode] = useState<PowerCode>();
  const model = nebulizerModels.find(({ design, power }) => design.code === designCode && power.code === powerCode);

  return (
    <section id="choose-nebulizer-model" className="scroll-mt-28 border-b border-line bg-canvas" aria-labelledby="choose-nebulizer-title">
      <div className="site-container site-section-compact">
        <h2 id="choose-nebulizer-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose Your Model</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <fieldset className="min-w-0">
            <legend className="mb-2.5 text-sm font-semibold">Device Design</legend>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {nebulizerDesigns.map((design) => (
                <label key={design.code} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="nebulizer-design"
                    value={design.code}
                    aria-labelledby={`nebulizer-design-${design.code}-label`}
                    checked={designCode === design.code}
                    onChange={() => setDesignCode(design.code)}
                    className="peer sr-only"
                  />
                  <span className={optionClass}>
                    <span className="relative flex aspect-[6/5] items-center justify-center bg-slate-50">
                      <Image
                        src={design.image.src}
                        alt={design.image.alt}
                        fill
                        sizes="(min-width: 1280px) 330px, (min-width: 768px) 28vw, 44vw"
                        className="object-cover mix-blend-multiply"
                      />
                    </span>
                    <span id={`nebulizer-design-${design.code}-label`} className="flex min-h-11 items-center px-3 py-2 text-sm font-semibold sm:px-4">{design.label}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex min-w-0 flex-col gap-4">
            <fieldset className="min-w-0">
              <legend className="mb-2.5 text-sm font-semibold">Power Supply</legend>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {nebulizerPowerOptions.map((power) => (
                  <label key={power.code} className="block cursor-pointer">
                    <input
                      type="radio"
                      name="nebulizer-power"
                      value={power.code}
                      checked={powerCode === power.code}
                      onChange={() => setPowerCode(power.code)}
                      className="peer sr-only"
                    />
                    <span className={optionClass}>
                      <span className="flex min-h-11 items-center justify-center px-2 py-2 text-center text-xs font-semibold sm:text-sm">
                        {power.label}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex grow flex-col justify-center rounded-xl border border-line bg-white p-4 sm:p-5">
              <div role="status">
                <p className="text-sm font-medium text-copy">Selected Model</p>
                {model ? (
                  <>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">{model.id}</p>
                    <p className="mt-1.5 text-sm leading-6 text-copy">{model.design.label} · {model.power.label}</p>
                    <p className="text-sm leading-6 text-copy">{model.design.dimensions} (L × W × H)</p>
                  </>
                ) : (
                  <p className="mt-1.5 text-sm leading-6 text-copy">Select a design and power supply to see the model number.</p>
                )}
              </div>
              {model && (
                <Link href={getProductInquiryHref("nebulizers", model.id)} className="button-primary mt-4 self-start">
                  Inquire About {model.id}
                </Link>
              )}
            </div>
          </div>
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
    </section>
  );
}
