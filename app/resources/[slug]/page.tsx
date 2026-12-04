import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuyingGuideHref, pulseOximeterBuyingGuides } from "@/data/pulseOximeterBuyingGuides";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { siteUrl } from "@/data/siteUrl";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pulseOximeterBuyingGuides.map(({ slug }) => ({ slug }));
}

function getGuide(slug: string) {
  const guide = pulseOximeterBuyingGuides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  const title = `${guide.title} | YimiLife`;
  const url = siteUrl(getBuyingGuideHref(guide.slug));
  return {
    title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title, description: guide.description, url, type: "article", images: [{ url: guide.image.src, alt: guide.image.alt }] },
  };
}

export default async function BuyingGuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  const url = siteUrl(getBuyingGuideHref(guide.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        image: siteUrl(guide.image.src),
        mainEntityOfPage: url,
        author: { "@id": siteUrl("/#organization") },
        publisher: { "@id": siteUrl("/#organization") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Insights", item: siteUrl("/resources") },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <div className="border-b border-line bg-canvas">
          <div className="site-container grid items-center gap-6 py-8 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <Link href="/resources#buying-guides" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
                Buying Guides
              </Link>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{guide.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-copy">{guide.description}</p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-white">
              <Image
                src={guide.image.src}
                alt={guide.image.alt}
                fill
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 90vw"
                className={guide.image.fit === "contain" ? "object-contain p-3" : "object-cover"}
              />
            </div>
          </div>
        </div>
        <div className="site-container grid items-start gap-6 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
          <div className="max-w-[72ch] space-y-7">
            {guide.sections.map(({ title, paragraphs, links }) => (
              <section key={title} className="border-b border-line pb-6 last:border-0 last:pb-0">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-7 text-copy">{paragraph}</p>
                ))}
                {links && (
                  <div className="mt-2 flex flex-wrap gap-x-5">
                    {links.map(({ href, label }) => (
                      <Link key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
          <aside className="rounded-xl border border-brand-200 bg-brand-50 p-5 lg:sticky lg:top-28" aria-label="Private-label pulse oximeter quote">
            <p className="text-lg font-semibold text-ink">Plan a Private-Label Order</p>
            <p className="mt-2 text-sm leading-6 text-copy">Share your market and estimated quantity for a model recommendation and indicative quote.</p>
            <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary mt-4 w-full justify-center">
              Request a Private-Label Quote
            </Link>
            <Link href="/products/pulse-oximeter#pulse-oximeter-models" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              Compare Fingertip Models
            </Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
