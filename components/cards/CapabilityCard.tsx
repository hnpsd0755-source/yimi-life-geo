import Image from "next/image";
import type { ReactNode } from "react";

type CapabilityMedia = { src: string; alt: string; width: number } | { icons: string[] };

export function CapabilityCard({
  id,
  as: Card = "li",
  heading: Heading = "h4",
  titleId,
  title,
  description,
  media,
  icon,
  children,
}: {
  id?: string;
  as?: "li" | "article" | "section";
  heading?: "h2" | "h3" | "h4";
  titleId?: string;
  title: ReactNode;
  description?: string;
  media?: CapabilityMedia;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Card
      id={id}
      aria-labelledby={titleId}
      className={`min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-line bg-white ${media ? "grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 p-3 md:flex md:flex-col md:items-stretch md:gap-0 md:p-0" : "p-4"}`}
    >
      {media && (
        <div className="flex h-20 items-center justify-center overflow-hidden rounded-lg bg-canvas md:h-32 md:rounded-none md:border-b md:border-line md:px-4 lg:h-36">
          {"icons" in media ? (
            <div className="flex items-center gap-1 md:gap-2">
              {media.icons.map((src) => (
                <Image key={src} src={src} alt="" width={120} height={120} unoptimized className="size-6 md:size-10 lg:size-12 mix-blend-multiply" />
              ))}
            </div>
          ) : (
            <Image
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={384}
              unoptimized
              className="h-full max-w-full object-contain p-1 mix-blend-multiply md:p-2"
            />
          )}
        </div>
      )}
      <div className={media ? "min-w-0 md:p-4 lg:p-5" : "min-w-0"}>
        {icon && <div aria-hidden="true" className="mb-3 inline-flex rounded-lg bg-brand-50 p-2 text-brand-800">{icon}</div>}
        <Heading id={titleId} className={`scroll-mt-28 font-semibold tracking-tight text-ink ${Heading === "h2" ? "text-xl" : "text-base"}`}>{title}</Heading>
        {description && <p className="mt-1.5 text-sm leading-5.5 text-pretty text-copy">{description}</p>}
        {children}
      </div>
    </Card>
  );
}
