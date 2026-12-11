import Image from "next/image";
import Link from "next/link";

export function InsightCard({
  title,
  image,
  imageAlt = "",
  category,
  href,
  description,
  containImage,
  related,
  status,
}: {
  title: string;
  image?: string;
  imageAlt?: string;
  category?: string;
  href?: string;
  description?: string;
  containImage?: boolean;
  related?: { href: string; label: string };
  status?: string;
}) {
  const cover = image && (
    <Image
      src={image}
      alt={imageAlt}
      fill
      sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 48px)"
      className={containImage ? "object-contain p-3 mix-blend-multiply" : "object-cover"}
    />
  );

  return (
    <article className="flex h-full min-w-0 flex-col border-b border-line pb-5">
      {cover && <div className="relative aspect-video overflow-hidden rounded-xl bg-canvas">{cover}</div>}
      {category && <p className="mt-3 text-xs font-semibold tracking-wide text-brand-800">{category}</p>}
      <h2 className="mt-1.5 text-lg leading-snug font-semibold text-pretty sm:text-xl">
        {href ? <Link href={href} className="underline-offset-4 hover:text-brand-800 hover:underline">{title}</Link> : title}
      </h2>
      {description && <p className="mt-2 text-sm leading-6 text-copy">{description}</p>}
      {status && <p className="mt-2 text-xs text-muted">{status}</p>}
      {related && (
        <Link href={related.href} className="mt-auto inline-flex min-h-11 items-center pt-1 text-sm font-semibold text-brand-800 underline underline-offset-4">
          {related.label}
        </Link>
      )}
    </article>
  );
}
