import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type ProductCardProps = {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  heading: "h2" | "h3" | "h4";
  image?: { src: string; alt: string; sizes: string; thumbnail?: boolean };
  media?: ReactNode;
  children?: ReactNode;
  href?: string;
  linkLabel?: string;
  linkAriaLabel?: string;
  imageLinkLabel?: string;
  inquiry?: { href: string; label: string; ariaLabel?: string; primary?: boolean };
  featured?: boolean;
  compact?: boolean;
};

export function ProductCard({
  id,
  title,
  description,
  heading: Heading,
  image,
  media,
  children,
  href,
  linkLabel,
  linkAriaLabel,
  imageLinkLabel,
  inquiry,
  featured = false,
  compact = false,
}: ProductCardProps) {
  const photo = image ? (
    <Image src={image.src} alt={image.alt} sizes={image.sizes} fill className={compact || image.thumbnail ? "object-contain p-1 mix-blend-multiply" : "object-contain p-3 mix-blend-multiply sm:p-4"} />
  ) : imageLinkLabel ? media : null;
  const mediaClass = compact
    ? "relative block aspect-square overflow-hidden rounded-lg bg-canvas"
    : `relative block aspect-video border-b border-line bg-canvas ${featured ? "" : "sm:aspect-[4/3]"}`;
  const layout = compact
    ? "grid grid-cols-[4.5rem_minmax(0,1fr)] grid-rows-[1fr_auto] items-start gap-x-3 gap-y-2 px-3 pt-3 pb-1"
    : "flex h-full flex-col";
  const compactActions = inquiry?.primary && !media && (!image || image.thumbnail);
  const summary = (
    <>
      <Heading className={compact ? "text-base font-semibold leading-snug tracking-tight text-ink" : "text-xl font-semibold tracking-tight text-ink xl:text-2xl"}>{title}</Heading>
      {description && <div className={compact ? "mt-1 text-xs leading-5 text-copy" : "mt-2 text-sm leading-6 text-copy"}>{description}</div>}
    </>
  );

  return (
    <article id={id} className={`min-w-0 scroll-mt-28 overflow-hidden border border-line bg-white ${layout} ${featured ? "rounded-2xl shadow-sm" : "rounded-xl"}`}>
      {media && !imageLinkLabel && <div className={compact ? "" : "border-b border-line bg-canvas p-3"}>{media}</div>}
      {photo && !(image?.thumbnail && href) && (href && imageLinkLabel ? (
        <Link
          href={href}
          aria-label={imageLinkLabel}
          className={`${mediaClass} transition-colors hover:bg-brand-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600`}
        >
          {photo}
        </Link>
      ) : (
        <div className={mediaClass}>{photo}</div>
      ))}
      <div className={compact ? "contents" : "flex min-w-0 flex-1 flex-col p-4 sm:p-5"}>
        <div className={compact ? "min-w-0" : "contents"}>
          {image?.thumbnail && href ? (
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">{summary}</div>
              <Link href={href} aria-label={imageLinkLabel} className="relative size-20 shrink-0 rounded-lg bg-canvas hover:bg-brand-50 lg:size-28">
                {photo}
              </Link>
            </div>
          ) : summary}
          {children}
        </div>
        {((href && linkLabel) || inquiry) && (
          <div className={`mt-auto flex flex-wrap items-center gap-y-1 ${compact ? "col-span-full justify-between border-t border-line" : "pt-3"} ${compactActions ? "@container gap-x-3" : "gap-x-4"}`}>
            {href && linkLabel && (
              <Link
                href={href}
                aria-label={linkAriaLabel}
                className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                {linkLabel}
                <span aria-hidden="true" className="shrink-0">→</span>
              </Link>
            )}
            {inquiry && (
              <Link
                href={inquiry.href}
                aria-label={inquiry.ariaLabel}
                className={inquiry.primary ? `button-primary ${compactActions ? "@max-[21rem]:px-2! @max-[19rem]:grow @max-[17rem]:w-full" : ""}` : compact ? "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4" : "button-secondary"}
              >
                {inquiry.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
