import Link from "next/link";
import type { ReactNode } from "react";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { ProcurementFaq } from "./ProcurementFaq";
import { SpecificationSection } from "./ProductSpecifications";

type CategoryLink = { label: string; href: string };
type CategoryResources = { description: string; links: readonly CategoryLink[] };

type ProductCategoryPageProps = {
  title: string;
  description: string;
  modelsId: string;
  modelCards: ReactNode;
  specifications: ReactNode;
  specificationId?: string;
  privateLabel: CategoryResources;
  documents: CategoryResources;
  faq: readonly { question: string; answer: string }[];
};

const linkClass = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4";

export function ProductCategoryPage({
  title,
  description,
  modelsId,
  modelCards,
  specifications,
  specificationId = "specifications",
  privateLabel,
  documents,
  faq,
}: ProductCategoryPageProps) {
  return (
    <main className="bg-white text-ink">
      <section id={modelsId} className="site-section-compact site-container scroll-mt-28" aria-labelledby="product-category-title">
        <h1 id="product-category-title" className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-copy">{description}</p>
        <div className="mt-6">{modelCards}</div>
      </section>

      <SpecificationSection id={specificationId} titleId="category-specifications-title" title="Specifications">
        {specifications}
      </SpecificationSection>

      <div className="site-container grid gap-4 pt-8 sm:pt-10 md:grid-cols-2 md:gap-5 lg:pt-12">
        {([
          ["private-label-options", "Private-Label Options", privateLabel],
          ["model-documents", "Model Documents", documents],
        ] as const).map(([id, heading, resource]) => (
          <CapabilityCard key={id} id={id} as="section" heading="h2" titleId={id + "-title"} title={heading} description={resource.description}>
            <div className="mt-1 flex flex-wrap gap-x-5">
              {resource.links.map(({ label, href }) => (
                <Link key={href} href={href} className={linkClass}>{label}</Link>
              ))}
            </div>
          </CapabilityCard>
        ))}
      </div>

      <ProcurementFaq items={faq} />
    </main>
  );
}
