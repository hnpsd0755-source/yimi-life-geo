import Image from "next/image";
import Link from "next/link";

export function InsightCard({
  title,
  image,
  imageAlt,
  href,
  description,
  containImage,
}: {
  title: string;
  image: string;
  imageAlt: string;
  href: string;
  description: string;
  containImage: boolean;
}) {
  return (
    <article className="h-full min-w-0">
      <Link
        href={href}
        aria-label={title}
        className="group flex h-full flex-col rounded-xl border border-line bg-white transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        <div className="relative aspect-video overflow-hidden rounded-t-xl border-b border-line bg-canvas">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 640px) 48vw, calc(100vw - 48px)"
            className={containImage ? "object-contain p-3" : "object-cover"}
          />
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="text-lg leading-snug font-semibold text-pretty group-hover:text-brand-800 sm:text-xl">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-copy">{description}</p>
          <span className="mt-auto pt-4 text-sm font-semibold text-brand-800">
            Read Guide <span aria-hidden="true" className="ml-1">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
