import { publisherIdentity } from "@/data/organizationSchema";
import { fingertipMOQ } from "@/data/fingertipOrdering";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/cards/ProductCard";
import { AdditionalProductLinks } from "@/components/products/AdditionalProductLinks";
import { companyProfile } from "@/data/companyProfile";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { clinicalThermometersCategory, clinicalThermometersHref } from "@/data/thermometerModels";

const pageTitle = "Pulse Oximeter & Blood Pressure Monitor OEM/ODM | YimiLife";
const pageDescription =
  "YimiLife manufactures pulse oximeters, blood pressure monitors and wearable monitoring devices in Shenzhen, China, for healthcare brands and distributors.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteUrl("/"),
    siteName: "YimiLife",
    type: "website",
  },
};

const productFamilies = [
  {
    title: "Pulse Oximeters",
    description: "Explore fingertip, handheld and wearable pulse oximeters.",
    image: pulseOximeterImages.YM503,
    imageAlt: "YM503 fingertip pulse oximeter",
    href: "/products/pulse-oximeter",
  },
  {
    title: "Blood Pressure Monitors",
    description: "Compare upper-arm models, cuff configurations and OEM options.",
    image: "/products/blood-pressure/yp7101.webp",
    imageAlt: "YP7101 upper-arm blood pressure monitor",
    href: "/products/blood-pressure-monitor",
  },
  {
    title: clinicalThermometersCategory,
    description: "Explore YT101, YT102 and YT103 wearable temperature patches.",
    image: "/products/thermometers/yt101-front.webp",
    imageAlt: "YT101 panda-shaped wearable temperature patch",
    href: clinicalThermometersHref,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...publisherIdentity,
      alternateName: companyProfile.legalNameChinese,
      legalName: companyProfile.legalName,
      foundingDate: companyProfile.foundingDate,
      email: companyProfile.email,
      telephone: companyProfile.telephone,
      contactPoint: {
        "@type": "ContactPoint",
        name: companyProfile.contactName,
        contactType: "OEM/ODM inquiries",
        telephone: companyProfile.telephone,
        email: companyProfile.email,
      },
      description:
        "YimiLife is an ISO 13485 medical device OEM/ODM manufacturer in Shenzhen, China, supporting pulse oximeter, blood pressure monitor and wearable monitoring platforms for overseas healthcare buyers.",
      address: {
        "@type": "PostalAddress",
        ...companyProfile.address,
      },
      knowsAbout: [
        "Medical device OEM/ODM manufacturing",
        "Pulse oximeter manufacturing",
        "Blood pressure monitor manufacturing",
        "Wearable monitoring and connected health device design",
        "SpO2 monitoring",
        "PI 0.1% low-perfusion",
        "Performance under motion conditions",
        "SpO₂ performance across diverse skin pigmentation",
        "Bluetooth SDK integration",
        "ISO 13485 quality management system",
      ],
    },
    {
      "@type": "WebPage",
      "@id": siteUrl("/#webpage"),
      url: siteUrl("/"),
      name: metadata.title,
      description: metadata.description,
      isPartOf: { "@id": siteUrl("/#website") },
      about: { "@id": publisherIdentity["@id"] },
      mainEntity: { "@id": siteUrl("/#products") },
    },
    {
      "@type": "ItemList",
      "@id": siteUrl("/#products"),
      name: "YimiLife product portfolio",
      itemListElement: productFamilies.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CollectionPage",
          "@id": siteUrl(item.href + "#webpage"),
          name: item.title,
          description: item.description,
          url: siteUrl(item.href),
          isPartOf: { "@id": siteUrl("/#website") },
        },
      })),
    },
  ],
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="bg-canvas text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="border-b border-brand-100 bg-gradient-to-br from-white via-canvas to-brand-100">
        <div className="site-container grid items-center gap-5 py-8 sm:py-12 md:grid-cols-[0.93fr_1.07fr] md:gap-7 lg:gap-14 lg:py-16">
          <div className="@container">
            <h1 className="max-w-xl text-[clamp(1.5rem,9cqw,3rem)] leading-[1.1] font-semibold tracking-tight">
              Pulse Oximeter &amp; <span className="inline-block">Blood Pressure Monitor</span> Manufacturer
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-copy lg:mt-5 lg:text-lg lg:leading-8">
              YimiLife manufactures pulse oximeters, blood pressure monitors and wearable monitoring devices in Shenzhen, China, for healthcare brands and distributors.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 lg:mt-7 lg:gap-x-5">
              <Link href="#products" className="button-primary gap-2">
                Explore Products <ArrowIcon />
              </Link>
              <Link href="/manufacturing-quality#manufacturing-operations" className="text-link gap-1.5 max-lg:[&>svg]:hidden">
                See Our Factory <ArrowIcon />
              </Link>
            </div>
          </div>
          <Image
            src="/homepage/P2/selected/home-hero-product-family-yh01-transparent.png"
            alt="YimiLife product family with fingertip, handheld and wrist pulse oximeters, an upper-arm blood pressure monitor, a wearable temperature patch and a compressor nebulizer"
            width={1536}
            height={1024}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 94vw"
            className="mx-auto h-auto w-full max-w-lg md:max-w-none"
          />
        </div>
      </section>

      <section id="products" className="site-section-compact scroll-mt-24" aria-labelledby="product-families">
        <div className="site-container">
          <h2 id="product-families" className="scroll-mt-24 text-3xl font-semibold tracking-tight sm:text-4xl">
            Product Portfolio
          </h2>
          <div className="site-card-grid mt-5 items-stretch sm:mt-6 md:grid-cols-3">
            {productFamilies.map(({ title, description, image, imageAlt, href }) => (
              <ProductCard
                key={href}
                title={title}
                description={description}
                heading="h3"
                image={{ src: image, alt: imageAlt, sizes: "(min-width: 1280px) 390px, (min-width: 768px) 31vw, calc(100vw - 48px)" }}
                href={href}
                imageLinkLabel={title}
                featured
              />
            ))}
          </div>
          <AdditionalProductLinks />
        </div>
      </section>

      <section className="site-section-compact border-y border-line bg-white" aria-labelledby="manufacturing-title">
        <div className="site-container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="manufacturing-title" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Manufacturing &amp; Quality</h2>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 sm:gap-6">
              <div>
                <dt className="text-sm text-copy">Manufacturing site</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{companyProfile.manufacturingSiteArea}</dd>
              </div>
              <div>
                <dt className="text-sm text-copy">Monthly capacity</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{companyProfile.monthlyProductionCapacity} <span className="text-sm font-medium">units</span></dd>
              </div>
            </dl>
            <p className="mt-4 text-sm font-semibold leading-6 text-ink">25+ FDA / MDR / NMPA certified models</p>
            <p className="mt-1 text-sm leading-6 text-copy">Fingertip pulse oximeters are 100% calibrated with Fluke simulator or test device.</p>
            <div className="mt-1 flex flex-wrap gap-x-5">
              <Link href="/manufacturing-quality#quality-system" className="text-link gap-2">
                ISO 13485 Quality System <ArrowIcon />
              </Link>
              <Link href="/manufacturing-quality#credential-documents" className="text-link gap-2">
                Regulatory Documents <ArrowIcon />
              </Link>
            </div>
            <h3 className="mt-3 border-t border-line pt-4 font-semibold">Fingertip Pulse Oximeter MOQ</h3>
            <dl className="mt-2 grid gap-1 text-sm leading-6 sm:grid-cols-3">
              {[
                ["Standard", fingertipMOQ.standard],
                ["Printed logo", fingertipMOQ.branding],
                ["Custom housing color", fingertipMOQ.housing],
              ].map(([option, quantity]) => (
                <div key={option} className="flex justify-between gap-x-2 sm:flex-col sm:justify-start">
                  <dt className="text-copy">{option}</dt>
                  <dd className="font-semibold sm:order-first sm:text-base">{quantity}</dd>
                </div>
              ))}
            </dl>
            <Link href="/manufacturing-quality#ordering-terms" className="text-link mt-1 gap-2">
              Order Minimums &amp; Lead Times <ArrowIcon />
            </Link>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-canvas">
            <div className="relative aspect-[3/2] sm:aspect-[16/10]">
              <Image
                src="/homepage/P2/selected/manufacturing-production-line.jpg"
                alt="Staff working on YimiLife’s assembly line in Shenzhen"
                fill
                sizes="(min-width: 1280px) 585px, (min-width: 1024px) 47vw, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-line px-4 py-3 text-sm text-copy">YimiLife assembly line in Shenzhen</figcaption>
          </figure>
        </div>
      </section>

      <section className="site-section-compact site-container" aria-labelledby="oem-title">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12">
          <div>
            <h2 id="oem-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">OEM/ODM Projects</h2>
            <p className="mt-3 max-w-md leading-7 text-copy">
              Brand an existing model or discuss housing design, software and module integration with our team.
            </p>
            <Link href="/oem-odm" className="button-secondary mt-5 gap-2">
              Explore OEM/ODM Services <ArrowIcon />
            </Link>
          </div>
          <article className="grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:grid-cols-[minmax(0,1fr)_8rem] sm:gap-5 sm:p-6">
            <div>
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">Private-label pulse oximeter case</h3>
              <p className="mt-2 text-sm leading-6 text-copy">
                Custom housing color and branded packaging. The buyer approved mass production in writing after a sample revision.
              </p>
              <Link href="/case-studies#private-label-pulse-oximeter" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                Read the Case <ArrowIcon />
              </Link>
            </div>
            <figure>
              <div className="relative aspect-square overflow-hidden rounded-lg bg-white">
                <Image
                  src="/oem-odm/oximeter-reference.webp"
                  alt="Black fingertip pulse oximeter used as the project reference"
                  fill
                  sizes="(min-width: 640px) 128px, 96px"
                  className="object-contain p-1"
                />
              </div>
              <figcaption className="mt-1.5 text-center text-xs text-copy">Reference model</figcaption>
            </figure>
          </article>
        </div>
      </section>

      <section className="site-container pb-8 sm:pb-12 lg:pb-16" aria-labelledby="inquiry-title">
        <div className="rounded-2xl bg-brand-700 p-6 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2 id="inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Discuss Your OEM/ODM Project</h2>
            <p className="mt-2 max-w-xl leading-7 text-brand-50">Tell us the product, target market and customization you need.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:shrink-0">
            <Link href="/contact#project-inquiry" className="button-primary-inverse gap-2">
              Start a Project Inquiry <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
