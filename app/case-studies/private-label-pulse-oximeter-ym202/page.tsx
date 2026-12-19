import { breadcrumbs } from "@/data/breadcrumbs";
import { publisherIdentity } from "@/data/organizationSchema";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { siteUrl } from "@/data/siteUrl";
import { ym202CaseHref, ym202ComparisonImage, ym202KitImage, ym202OrderSummary, Ym202Comparison, Ym202Kit, Ym202Orders } from "../Ym202Case";

const title = "38,000 Private-Label Pulse Oximeters: YM202 Case Study";
const description =
  "See how a South American brand customized the YM202 pulse oximeter with its logo, Spanish manual and packaging, ordering 38,000 units across four orders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl(ym202CaseHref) },
  openGraph: {
    title,
    description,
    type: "article",
    url: siteUrl(ym202CaseHref),
    images: [ym202ComparisonImage],
  },
};

const caseUrl = siteUrl(ym202CaseHref);
const headline = "From 8,000 to 38,000 Units";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    publisherIdentity,
    {
      "@type": "WebPage",
      "@id": caseUrl + "#webpage",
      url: caseUrl,
      name: headline,
      isPartOf: { "@id": siteUrl("/case-studies#webpage") },
      mainEntity: { "@id": caseUrl + "#article" },
      breadcrumb: breadcrumbs([
        { name: "OEM/ODM Case Studies", href: "/case-studies" },
        { name: "YM202", href: caseUrl },
      ]),
    },
    {
      "@type": "Article",
      "@id": caseUrl + "#article",
      url: caseUrl,
      mainEntityOfPage: { "@id": caseUrl + "#webpage" },
      headline,
      description,
      abstract: ym202OrderSummary,
      articleSection: "OEM Case Studies",
      image: [siteUrl(ym202ComparisonImage), siteUrl(ym202KitImage)],
      author: { "@id": publisherIdentity["@id"] },
      publisher: { "@id": publisherIdentity["@id"] },
      about: [
        { "@id": siteUrl(getPulseOximeterDetailHref("YM202") + "#product") },
        { "@id": siteUrl("/oem-odm#existing-model-oem") },
      ],
    },
  ],
};

function Chapter({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
      <span className="font-mono text-sm font-medium tracking-wider text-brand-700">{number}</span>
      {title}
    </h2>
  );
}

const artwork = [
  {
    src: "/oem-odm/ym202-private-label-dieline.webp",
    alt: "Flat orange and white YM202 carton artwork with cut lines and folding tabs",
    label: "Box dieline",
    text: "The buyer designed the box using YimiLife’s cutting and folding template.",
  },
  {
    src: "/oem-odm/ym202-private-label-manual.webp",
    alt: "Spanish user manual layout with the cover, illustrated panels and fold lines",
    label: "Spanish manual",
    text: "The buyer translated our English manual. We prepared the Spanish print layout.",
  },
];

export default function Ym202CasePage() {
  return (
    <main className="scroll-mt-32 bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="text-sm leading-6 text-copy sm:text-base sm:leading-7">
        <div className="site-container pt-3 pb-8 sm:pt-5 sm:pb-12">
          <Link href="/oem-odm#ym202-case-study" className="text-link gap-2">
            <span aria-hidden="true">←</span> Back to OEM/ODM
          </Link>
          <div className="mt-4 grid items-center gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-brand-700 uppercase">
                OEM case study · YM202 fingertip pulse oximeter
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
                {headline}
              </h1>
              <p className="mt-3 max-w-2xl">
                How a South American brand customized its pulse oximeter with a white logo, Spanish instruction manual and branded packaging.
              </p>
              <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50 py-4 sm:py-5 [&_dd]:font-bold [&_dl>div:last-child>dd]:text-brand-950">
                <Ym202Orders />
              </div>
              <div className="mt-6">
                <Chapter number="01" title="The buyer’s brief" />
                <p className="mt-3 max-w-2xl">
                  A South American brand chose a black front panel for the white <Link href={getPulseOximeterDetailHref("YM202")} className="font-semibold text-brand-800 underline underline-offset-4">YM202</Link>.
                  We sent a mockup showing the buyer’s choice of logo size, color and placement.
                </p>
              </div>
            </div>
            <div>
              <Ym202Comparison />
              <p className="mt-3 text-xs leading-5 text-copy">
                Images were edited with AI for privacy. “YOUR BRAND” replaces the buyer’s logo. Print layouts are simplified.
              </p>
            </div>
          </div>
        </div>

        <section className="site-container">
          <div className="border-t border-ink pt-6 pb-9 sm:pb-12">
            <Chapter number="02" title="Preparing the artwork" />
            <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-8">
              {artwork.map(({ src, alt, label, text }) => (
                <figure key={src}>
                  <Image
                    src={src}
                    alt={alt}
                    width={1536}
                    height={1024}
                    sizes="(max-width: 767px) 95vw, (max-width: 1279px) 48vw, 592px"
                    className="h-auto w-full rounded-lg"
                  />
                  <figcaption className="mt-3 text-sm leading-6">
                    <strong className="block text-base font-semibold text-ink">{label}</strong>
                    {text}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-brand-100 bg-brand-50">
          <div className="site-container py-8 sm:py-10">
            <Chapter number="03" title="From a silver logo to white" />
            <ol role="list" className="mt-5 grid gap-4 md:grid-cols-3 md:gap-8">
              {[
                ["2026-03-09", "Mar 9, 2026", "After seeing the silver logo, the buyer requested white lettering."],
                ["2026-03-11", "Mar 11, 2026", "We screen-printed a new sample in white and emailed a photo."],
                ["2026-03-12", "Mar 12, 2026", "The buyer approved the revised logo by email."],
              ].map(([date, label, event]) => (
                <li key={date} className="grid content-start gap-1 border-l-2 border-brand-500 pl-4 md:border-t-2 md:border-l-0 md:pt-3 md:pl-0">
                  <time dateTime={date} className="font-serif text-xl text-brand-800 sm:text-2xl">{label}</time>
                  <p>{event}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="site-container grid gap-9 py-9 sm:py-12 md:grid-cols-2 md:gap-8">
          <section>
            <Chapter number="04" title="Approving the retail kit" />
            <div className="mt-5"><Ym202Kit /></div>
            <p className="mt-3">
              We made and photographed samples of the box, Spanish manual and carrying case.
              Production began only after the buyer approved all three by email.
            </p>
          </section>
          <section>
            <Chapter number="05" title="Production and shipment" />
            <figure className="mt-5">
              <Image
                src="/oem-odm/ym202-private-label-packing.webp"
                alt="Five rows of orange YM202 retail boxes inside an open shipping carton"
                width={1448}
                height={1086}
                sizes="(max-width: 767px) 95vw, (max-width: 1279px) 48vw, 592px"
                className="h-auto w-full rounded-lg"
              />
              <figcaption className="mt-2 text-center text-sm font-semibold text-ink">Retail boxes packed for shipment</figcaption>
            </figure>
            <p className="mt-3">
              We checked the approval emails, bill of materials (BOM) and internal order records before production.
              The buyer confirmed shipment from photos.
            </p>
          </section>
        </div>

        <section className="site-container pb-10 sm:pb-14">
          <div className="border-t border-ink pt-6">
            <Chapter number="06" title="First delivery and repeat orders" />
            <p className="mt-3">
              We delivered 8,000 units on <time dateTime="2026-05-10">May 10, 2026</time>. The buyer placed three more orders for 10,000 units each.
            </p>
            <Link href={getPulseOximeterInquiryHref("YM202", "quote")} className="button-primary mt-5 gap-2">
              Request a Similar OEM Quote <span aria-hidden="true">→</span>
            </Link>
            <details className="mt-2 text-sm leading-6">
              <summary className="w-fit cursor-pointer py-3 font-semibold text-brand-800">Sample and inspection options</summary>
              <p className="max-w-3xl">
                This order had no separate inspection report. Buyers can request physical samples
                for review before approving by email. They can also arrange a third-party inspection at our factory.
              </p>
            </details>
          </div>
        </section>
      </article>
    </main>
  );
}
