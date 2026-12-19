"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ModelPhotoGallery({ model, photos, compact = false, detailHref, selection, fullSize = false }: {
  model: string;
  fullSize?: boolean;
  selection?: { index: number; onSelect: (index: number) => void };
  compact?: boolean;
  detailHref?: string;
  photos: readonly { label: string; src: string; alt?: string; group?: "Colors" | "Designs"; design?: string }[];
}) {
  const [localIndex, setLocalIndex] = useState(0);
  const selected = selection?.index ?? localIndex;
  const setSelected = selection?.onSelect ?? setLocalIndex;
  const photo = photos[selected] ?? photos[0];
  const group = photos[0]?.group;
  const design = photo?.design ?? photo?.label;
  const groups = group ? [group, "Other views"] : ["Product photos"];

  return (
    <div className="min-w-0">
      <div className={compact ? "relative aspect-[16/9] overflow-hidden rounded-xl bg-canvas" : "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white"}>
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt ?? `${model} fingertip pulse oximeter, ${photo.label.toLowerCase()}`}
            fill
            preload={selected === 0}
            unoptimized={photo.src.startsWith("/products/nebulizers/") || photo.src.startsWith("/products/thermometers/")}
            sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
            className={compact ? "object-contain p-2 mix-blend-multiply" : "object-contain p-4 sm:p-6"}
          />
        ) : (
          <p className="px-4 text-sm text-copy">Photo pending for {model}.</p>
        )}
        {detailHref && <Link href={detailHref} aria-label={"Open " + model + " product details"} className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600" />}
      </div>
      {photos.length > 1 && groups.map((name) => {
        const items = photos.map((item, index) => ({ ...item, index })).filter((item) =>
          (!group || (item.group ?? "Other views") === name) && (!item.design || item.design === design)
        );
        if (!items.length) return null;
        const options = name === group;
        return (
          <div key={name} role="group" aria-label={compact ? `${model} appearance options` : name} className="mt-3">
            {group && <p className="mb-1.5 text-sm font-semibold text-ink">{name}</p>}
            <div className={options ? "flex flex-wrap gap-2 text-sm" : items.length === 4 ? "grid grid-cols-2 gap-2 min-[370px]:grid-cols-4 sm:flex sm:flex-wrap" : "flex flex-wrap gap-2"}>
              {items.map(({ label, src, index }) => (
                <button
                  key={src}
                  type="button"
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                  className={`flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-1 rounded-lg border border-line bg-white text-center text-xs font-semibold text-copy hover:border-brand-500 aria-pressed:border-brand-600 aria-pressed:bg-brand-50 aria-pressed:text-brand-800 ${options ? "px-3" : "flex-col px-1 py-1.5 sm:px-2"}`}
                >
                  {(!options || name === "Designs") && <span className={options ? "relative block size-8" : "relative block h-11 w-14"}>
                    <Image src={src} alt="" fill sizes="56px" className="object-contain" />
                  </span>}
                  <span className="text-xs font-semibold">{label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {photo && fullSize && (
        <a href={photo.src} target="_blank" rel="noopener" className="text-link mt-1 gap-2">
          Open Full-Size Photo <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
