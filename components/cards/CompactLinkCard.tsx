import Image from "next/image";
import Link from "next/link";
import { useId } from "react";

export function CompactLinkCard({
  title,
  id,
  description,
  href,
  image,
  ariaLabel = title,
}: {
  title: string;
  id?: string;
  description?: string;
  href: string;
  image?: { src: string; alt: string };
  ariaLabel?: string;
}) {
  const descriptionId = useId();

  return (
    <Link
      id={id}
      href={href}
      aria-label={ariaLabel}
      aria-describedby={description ? descriptionId : undefined}
      className="group flex h-full min-h-14 min-w-0 scroll-mt-28 items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-brand-500 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:px-4"
    >
      {image && (
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-lg bg-canvas sm:size-16">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 64px, 56px" className="object-contain mix-blend-multiply" />
        </span>
      )}
      <span className="min-w-0 grow">
        <span className="block text-sm leading-5 font-semibold text-ink group-hover:text-brand-800 sm:text-base">{title}</span>
        {description && <span id={descriptionId} className="mt-1 block text-sm leading-5 text-copy">{description}</span>}
      </span>
      <span aria-hidden="true" className="shrink-0 text-brand-800">→</span>
    </Link>
  );
}
