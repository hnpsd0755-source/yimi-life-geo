import Link from "next/link";
import type { ReactNode } from "react";
import { ProductCard } from "@/components/cards/ProductCard";
import { ViewSpecifications } from "./ViewSpecifications";

type TrailLink = { title: string; href: string };
type ProductCategory = TrailLink & { parent?: TrailLink };

export function ProductTrail({ category, current }: {
  category?: ProductCategory;
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 text-sm text-copy max-sm:text-xs max-sm:[&>a]:text-xs">
      <span className={category ? "hidden items-center gap-1.5 sm:flex" : "flex items-center gap-1.5"}>
        <Link className="text-link max-sm:text-xs" href="/">Home</Link>
        <span aria-hidden="true" className="text-muted">/</span>
      </span>
      <Link className="text-link" href="/#products">Products</Link>
      {category?.parent && (
        <>
          <span aria-hidden="true" className="text-muted">/</span>
          <Link className="text-link" href={category.parent.href}>{category.parent.title}</Link>
        </>
      )}
      {category && (
        <>
          <span aria-hidden="true" className="text-muted">/</span>
          <Link className="text-link" href={category.href}>{category.title}</Link>
        </>
      )}
      <span aria-hidden="true" className="text-muted">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function ProductModelGrid({ models }: {
  models: readonly {
    model: string;
    name?: string;
    id?: string;
    description: ReactNode;
    image?: string;
    alt?: string;
    media?: ReactNode;
    detailLabel?: string;
    href: string;
    quote: string;
    quoteLabel?: string;
  }[];
}) {
  const textFirst = models.some(({ image, media }) => !image && !media);
  const layout = models.length === 4
    ? "sm:grid-cols-2 xl:grid-cols-4 xl:[&_article_a:not(:has(img))]:w-full xl:[&_article_a:not(:has(img))]:justify-center"
    : models.length === 3
      ? "md:grid-cols-3 md:max-lg:[&_article_a:not(:has(img))]:w-full md:max-lg:[&_article_a:not(:has(img))]:justify-center"
      : "sm:grid-cols-2";
  return (
    <div className={`site-card-grid ${layout}`}>
      {models.map(({ model, name, id, description, image, alt, media, href, quote, quoteLabel, detailLabel }) => (
        <ProductCard
          key={model}
          id={id}
          title={name ? (
            <>
              <span className="mb-1 block text-sm font-bold tracking-wide text-brand-700">{model}</span>
              <span className={models.length === 4 ? "block xl:min-h-[2lh]" : undefined}>{name}</span>
            </>
          ) : model}
          description={description}
          heading="h2"
          image={image ? {
            src: image,
            alt: alt ?? (typeof description === "string" ? model + " " + description : model),
            thumbnail: textFirst,
            sizes: textFirst ? "112px" : models.length === 2 ? "(min-width: 1280px) 600px, (min-width: 640px) 46vw, 92vw" : "(min-width: 1280px) 392px, (min-width: 768px) 32vw, 92vw",
          } : undefined}
          media={media}
          href={href}
          linkLabel={detailLabel ?? "View Details"}
          linkAriaLabel={(detailLabel ?? "View details") + " for " + model}
          imageLinkLabel={media ? undefined : (detailLabel ?? "Open product details") + " for " + model}
          inquiry={{ href: quote, label: quoteLabel ?? "Request a Quote", ariaLabel: (quoteLabel ?? "Request a quote") + " for " + model, primary: true }}
        />
      ))}
    </div>
  );
}

export function ProductDetailIntro({ model, category, title, description, gallery, highlights, quote, quoteLabel = "Request a Quote", sample, documents, specificationsHref, specificationsLabel }: {
  model: string;
  category: ProductCategory;
  title: string;
  description: string;
  gallery: ReactNode;
  highlights?: ReactNode;
  quote: string;
  quoteLabel?: string;
  sample?: string;
  documents?: { href: string; kind: "shared" | "request" };
  specificationsHref?: string;
  specificationsLabel?: string;
}) {
  return (
    <section className="bg-white" aria-labelledby="model-title">
      <div className="site-container pt-2 pb-8 sm:pt-4 sm:pb-12">
        <ProductTrail category={category} current={model} />
        <div className={`mt-3 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_1fr] lg:gap-x-12 ${highlights ? "lg:gap-y-5" : "lg:gap-y-3"}`}>
          <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
            <h1 id="model-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
            <p className="mt-3 text-base leading-6 text-copy sm:text-lg sm:leading-7">{description}</p>
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-center">{gallery}</div>
          {highlights && <div className="lg:col-start-2 lg:row-start-2 lg:self-center">{highlights}</div>}
          <div className="row-start-2 lg:col-start-2 lg:row-start-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-sm:[&>a]:grow max-sm:[&>a]:px-3 max-[360px]:[&>a]:w-full">
              <Link href={quote} className="button-primary">{quoteLabel}</Link>
              <ViewSpecifications href={specificationsHref} label={specificationsLabel} />
            </div>
            {(sample || documents) && (
              <div className="mt-1 flex flex-wrap gap-x-3 max-sm:[&>a]:gap-1 sm:gap-x-5">
                {sample && <Link href={sample} className="text-link gap-2">Request a Sample <span aria-hidden="true">→</span></Link>}
                {documents && (
                  <Link id="model-documents" href={documents.href} className="text-link scroll-mt-28 gap-2">
                    {documents.kind === "shared" ? "View Shared Documents" : "Request Documents"} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedProducts({ children, single = false, title = "Related Products" }: { children: ReactNode; single?: boolean; title?: string }) {
  return (
    <section className="site-container py-8 sm:py-12" aria-labelledby="related-products">
      <h2 id="related-products" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className={single ? "mt-5" : "site-card-grid mt-5 sm:grid-cols-2"}>{children}</div>
    </section>
  );
}
