"use client";

import Image from "next/image";
import { useState } from "react";

export function ModelPhotoGallery({ model, photos, compact = false }: {
  model: string;
  compact?: boolean;
  photos: readonly { label: string; src: string; alt?: string }[];
}) {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected] ?? photos[0];

  return (
    <div className="min-w-0">
      <div className={compact ? "relative aspect-[16/9] overflow-hidden rounded-xl bg-canvas" : "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white"}>
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt ?? `${model} fingertip pulse oximeter, ${photo.label.toLowerCase()}`}
            fill
            preload={selected === 0}
            sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
            className={compact ? "object-contain p-2 mix-blend-multiply" : "object-contain p-4 sm:p-6"}
          />
        ) : (
          <p className="px-4 text-sm text-copy">Photo pending for {model}.</p>
        )}
      </div>
      {photos.length > 1 && (
        <div role="group" aria-label={compact ? `${model} appearance options` : "Product photos"} className="mt-3 flex flex-wrap gap-2">
          {photos.map(({ label, src }, index) => (
            <button
              key={src}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg border border-line bg-white px-2 py-1.5 text-xs font-semibold text-copy hover:border-brand-500 aria-pressed:border-brand-600 aria-pressed:bg-brand-50 aria-pressed:text-brand-800"
            >
              <span className="relative block h-11 w-14">
                <Image src={src} alt="" fill sizes="56px" className="object-contain" />
              </span>
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
