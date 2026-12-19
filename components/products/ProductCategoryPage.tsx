import { CollectionSchema, type Collection } from "./CatalogSchema";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProcurementFaq } from "./ProcurementFaq";
import { SpecificationSection } from "./ProductSpecifications";

type CategoryLink = { label: string; href: string };
type CategoryResources = { legacyId?: string; description: string; links: readonly CategoryLink[] };

type ProductCategoryPageProps = {
  title: string;
  description: string;
  modelsId: string;
  catalog: Collection;
  breadcrumbs: ReactNode;
  modelCards: ReactNode;
  specifications: ReactNode;
  specificationId?: string;
  specificationTitleId?: string;
  integration?: CategoryResources & { title: string };
  children?: ReactNode;
  faq: readonly { question: string; answer: ReactNode }[];
};

const linkClass = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4";

function ResourceRow({ id, title, resource }: { id: string; title: string; resource: CategoryResources }) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className="scroll-mt-28 p-4 sm:p-5 lg:flex lg:items-center lg:justify-between lg:gap-8">
      <div className="max-w-2xl">
        <h2 id={id + "-title"} className="scroll-mt-28 text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-1.5 text-sm leading-6 text-copy">{resource.description}</p>
      </div>
      <div id={resource.legacyId} className="mt-1 flex scroll-mt-40 flex-wrap gap-x-5 lg:mt-0 lg:max-w-[45%] lg:shrink-0 lg:justify-end">
        {resource.links.map(({ label, href }) => (
          <Link key={href} href={href} className={linkClass}>{label}</Link>
        ))}
      </div>
    </section>
  );
}

export function ProductCategoryPage({
  title,
  description,
  modelsId,
  catalog,
  breadcrumbs,
  modelCards,
  specifications,
  specificationId = "specifications",
  specificationTitleId = "category-specifications-title",
  integration,
  faq,
  children,
}: ProductCategoryPageProps) {
  return (
    <main className="bg-white text-ink">
      <CollectionSchema {...catalog} name={title} description={description} />
      <section id={modelsId} className="site-container scroll-mt-28 pt-2 pb-8 sm:pt-4 sm:pb-12" aria-labelledby="product-category-title">
        <div className="mb-3 lg:mb-6">{breadcrumbs}</div>
        <h1 id="product-category-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-pretty text-copy">{description}</p>
        <div className="mt-6">{modelCards}</div>
      </section>

      <SpecificationSection id={specificationId} titleId={specificationTitleId} title="Specifications">
        {specifications}
      </SpecificationSection>

      {integration && (
        <div className="site-container pt-8 sm:pt-10 lg:pt-12">
          <div className="rounded-xl border border-line">
            <ResourceRow id="integration" title={integration.title} resource={integration} />
          </div>
        </div>
      )}

      {children}
      <ProcurementFaq items={faq} />
    </main>
  );
}
