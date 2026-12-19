import { breadcrumbs } from "@/data/breadcrumbs";
import { publisherIdentity } from "@/data/organizationSchema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuyingGuideHref, pulseOximeterBuyingGuides } from "@/data/pulseOximeterBuyingGuides";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { companyProfile } from "@/data/companyProfile";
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
  const { record, sections } = guide;
  const publisher = { "@id": siteUrl("/#organization") };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      publisherIdentity,
      {
        "@type": "Article", "@id": url + "#article", url,
        headline: guide.title,
        description: guide.description,
        image: siteUrl(guide.image.src),
        articleSection: "Buying Guides",
        citation: record ? [record.url, siteUrl(record.pdf)] : undefined,
        mainEntityOfPage: { "@id": url + "#webpage" },
        author: publisher, publisher,
      },
      {
        "@type": "WebPage", "@id": url + "#webpage", url,
        name: guide.title, description: guide.description, publisher,
        isPartOf: { "@id": siteUrl("/resources#webpage") },
        mainEntity: { "@id": url + "#article" },
        breadcrumb: breadcrumbs([{ name: "Insights", href: "/resources" }, { name: guide.title, href: url }]),
      },
    ],
  };

  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className="border-b border-line bg-canvas">
          <div className="site-container grid items-center gap-5 pt-4 pb-7 sm:py-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:py-12">
            <div>
              <Link href="/resources#buying-guides" className="text-link gap-2">
                <span aria-hidden="true">←</span> Buying Guides
              </Link>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">{guide.title}</h1>
              <p className="mt-4 max-w-2xl leading-7 text-copy">{guide.description}</p>
              {record ? (
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="button-primary mt-5 gap-2">
                  Verify {record.number} on FDA.gov <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <a href="#checklist" className="text-link mt-3 gap-2">
                  Jump to the checklist <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>

            {record ? (
              <a href={record.pdf} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-brand-700 sm:gap-6 sm:p-6">
                <Image src={guide.image.src} alt={guide.image.alt} width={557} height={721}
                  sizes="(min-width: 640px) 145px, 23vw"
                  className="h-auto w-[30%] max-w-36 shrink-0 border border-line shadow-sm" />
                <div>
                  <p className="text-xs font-semibold text-brand-800">Example decision letter</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">{record.number}</p>
                  <p className="mt-1 text-sm leading-5 text-copy">{companyProfile.legalName}</p>
                  <p className="mt-2 text-sm leading-5 text-copy">{record.date} · {record.modelCount} models</p>
                  <span className="text-link gap-2 underline">Open PDF <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-2xl">
                <Image src={guide.image.src} alt={guide.image.alt} fill sizes="(min-width: 1024px) 540px, 94vw" className="object-cover" />
              </div>
            )}
          </div>
        </header>

        <div className="site-container grid items-start gap-7 pt-6 pb-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:py-12">
          <nav id="checklist" aria-label="Guide sections" className="scroll-mt-28 border-b border-line pb-3 lg:sticky lg:top-28 lg:border-0">
            <p className="font-semibold">Buyer’s checklist</p>
            <ol className="mt-2 grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:gap-x-6 lg:block">
              {sections.map(({ id, label }, i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-link gap-2">
                    <span className="text-xs tabular-nums text-copy" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="min-w-0">
            {sections.map(({ id, title, paragraphs, photo, links }, i) => (
              <section id={id} key={id} className="mb-7 scroll-mt-28 border-b border-line pb-5">
                <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-pretty sm:text-2xl">
                  <span className="text-base tabular-nums text-brand-700">{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </h2>
                <div className={photo ? "mt-3 grid items-start gap-4 sm:grid-cols-[1.4fr_1fr] sm:gap-6" : "mt-3"}>
                  <div>
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mt-3 max-w-[74ch] leading-7 text-copy first:mt-0">{paragraph}</p>
                    ))}
                    <div className="mt-2 flex flex-wrap gap-x-6">
                      {links.map(({ href, label }) => (
                        <Link key={href} href={href} className="text-link gap-2">
                          {label} <span aria-hidden="true">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                  {photo && (
                    <Image src={photo.src} alt={photo.alt} width={1440} height={960}
                      sizes="(min-width: 640px) 350px, 92vw" className="h-auto w-full rounded-xl" />
                  )}
                </div>
              </section>
            ))}
            <aside className="rounded-2xl bg-brand-50 p-5 sm:p-7" aria-label="Private-label pulse oximeter quote">
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Plan a Private-Label Order</h2>
              <p className="mt-2 leading-7 text-copy">Share your target market, preferred model and estimated first order quantity.</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary">
                  Request a Private-Label Quote
                </Link>
                <Link href="/products/fingertip-pulse-oximeter#pulse-oximeter-models" className="text-link gap-2">
                  Compare Fingertip Models <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}
