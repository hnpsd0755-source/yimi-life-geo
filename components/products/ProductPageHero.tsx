import type { ReactNode } from "react";
import Image from "next/image";

export function ProductPageHero({
  title,
  description,
  image,
  media,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
} & ({ image: { src: string; alt: string }; media?: never } | { image?: never; media: ReactNode })) {
  return (
    <section className="border-b border-line py-10 lg:py-16">
      <div className="site-container grid items-center gap-7 lg:grid-cols-[0.84fr_1.16fr] lg:gap-12">
        <div>
          <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-500" />
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-copy lg:text-lg lg:leading-8">{description}</p>
          <div className="mt-6 flex flex-wrap gap-3">{children}</div>
        </div>
        {media ?? (image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-canvas">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, calc(100vw - 48px)"
              className="object-contain mix-blend-multiply"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
