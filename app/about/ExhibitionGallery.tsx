"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  {
    name: "WHX Dubai 2026",
    location: "Dubai, UAE",
    src: "/about/exhibitions/whx-dubai-2026.webp",
    alt: "Three people at the World Health Expo registration entrance in Dubai",
  },
  {
    name: "MEDICA 2025",
    location: "Düsseldorf, Germany",
    src: "/about/exhibitions/medica-2025.webp",
    alt: "Glass-roofed entrance hall at MEDICA in Düsseldorf",
  },
  {
    name: "MEDICA 2022",
    location: "Düsseldorf, Germany",
    src: "/about/exhibitions/medica-2022.webp",
    alt: "Two people beneath the MEDICA 2022 welcome sign in Düsseldorf",
    position: "50% 12%",
  },
];

export function ExhibitionGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof photos)[number] | null>(null);

  return (
    <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 md:grid-cols-[7fr_4fr] md:grid-rows-2">
      {photos.map((photo, index) => (
        <button
          key={photo.src}
          type="button"
          aria-label={`Enlarge photo: ${photo.name}, ${photo.location}`}
          aria-haspopup="dialog"
          className="group flex min-w-0 cursor-zoom-in flex-col rounded-xl text-left first:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 md:first:col-span-1 md:first:row-span-2"
          onClick={() => {
            setActive(photo);
            dialog.current?.showModal();
          }}
        >
          <span className={`relative w-full grow overflow-hidden rounded-xl bg-canvas ${index === 0 ? "aspect-[4/3] md:aspect-[3/2]" : "aspect-[4/3] md:aspect-auto"}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={index === 0
                ? "(min-width: 1280px) 761px, (min-width: 768px) 63vw, 100vw"
                : "(min-width: 1280px) 435px, (min-width: 768px) 36vw, 50vw"}
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
            <span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-slate-950/65 text-white group-hover:bg-brand-700">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />
              </svg>
            </span>
          </span>
          <span className="mt-2 flex flex-wrap items-baseline gap-x-3">
            <span className="text-sm font-semibold text-ink group-hover:text-brand-700 sm:text-base">{photo.name}</span>
            <span className="text-xs text-copy sm:text-sm">{photo.location}</span>
          </span>
        </button>
      ))}
      <dialog
        ref={dialog}
        aria-labelledby="exhibition-caption"
        className="fixed inset-0 m-auto w-[min(94vw,72rem)] max-w-none overflow-hidden rounded-xl bg-slate-950 text-white backdrop:bg-slate-950/85"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={(event) => {
          // A queued close event may arrive after the next photo has opened.
          if (!event.currentTarget.open) setActive(null);
        }}
      >
        {active && (
          <>
            <div className="relative h-[min(72vw,76dvh)]">
              <Image src={active.src} alt={active.alt} fill unoptimized className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-4">
              <p id="exhibition-caption" className="text-sm font-semibold">{active.name} · {active.location}</p>
              <button type="button" aria-label="Close photo" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-white/15" onClick={() => dialog.current?.close()}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
