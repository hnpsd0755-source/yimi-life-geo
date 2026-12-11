import Image from "next/image";
import Link from "next/link";

export type ProcessStep = {
  title: string;
  description?: string;
  image?: { src: string; alt: string; crop?: string };
  link?: { href: string; label: string };
};

export function ProcessStepCard({ title, description, image, link, number, heading: Heading = "h4" }: ProcessStep & { number: number; heading?: "h3" | "h4" }) {
  return (
    <li className={`min-w-0 overflow-hidden rounded-xl border border-line bg-white ${image ? "grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-3 p-3 min-[380px]:grid-cols-[6.5rem_minmax(0,1fr)] sm:flex sm:flex-col sm:gap-0 sm:p-0" : "flex flex-col p-4"}`}>
      {image && (
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-canvas sm:aspect-video sm:rounded-none sm:border-b sm:border-line">
          <Image src={image.src} alt={image.alt} fill unoptimized className={`object-cover ${image.crop ?? "object-center"}`} />
        </div>
      )}
      <div className={`flex min-w-0 flex-1 flex-col ${image ? "sm:p-4" : ""}`}>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-800">
            {number}
          </span>
          <Heading className="text-sm font-semibold text-ink sm:text-base">{title}</Heading>
        </div>
        {description && <p className="mt-1.5 text-sm leading-5 text-copy sm:leading-6">{description}</p>}
        {link && (
          <div className="mt-auto pt-1">
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {link.label}
              <span aria-hidden="true" className="shrink-0 no-underline">→</span>
            </Link>
          </div>
        )}
      </div>
    </li>
  );
}
