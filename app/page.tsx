import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdditionalProductLinks } from "@/components/products/AdditionalProductLinks";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";

const pageTitle = "Pulse Oximeter & Blood Pressure Monitor OEM/ODM | YimiLife";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "YimiLife manufactures pulse oximeters, blood pressure monitors and wearable monitoring devices for healthcare brands and distributors. Explore models, quality documentation and private-label options.",
  alternates: {
    canonical: "https://www.yimilife.com/",
  },
  openGraph: {
    title: pageTitle,
    description:
      "YimiLife manufactures pulse oximeters, blood pressure monitors and wearable monitoring devices for healthcare brands and distributors. Explore models, quality documentation and private-label options.",
    url: "https://www.yimilife.com/",
    siteName: "YimiLife",
    type: "website",
  },
};

const productFamilies = [
  {
    title: "Pulse Oximeters",
    description: "Compare fingertip models by display, form factor and features.",
    image: pulseOximeterImages.YM503,
    imageAlt: "YM503 fingertip pulse oximeter",
    href: "/products/pulse-oximeter",
    cta: "View Pulse Oximeters",
    relatedLink: { label: "PulseMatrix™ · PI 0.1% low-perfusion", href: "/technology#low-perfusion" },
  },
  {
    title: "Blood Pressure Monitors",
    description: "Compare upper-arm models, cuff configurations and OEM options.",
    image: "/products/blood-pressure/yp7101.webp",
    imageAlt: "YP7101 upper-arm blood pressure monitor",
    href: "/products/blood-pressure-monitor",
    cta: "View Blood Pressure Monitors",
  },
  {
    title: "Wearable Monitoring Devices",
    description: "Explore the YW01 wrist pulse oximeter and wearable temperature patch.",
    image: "/products/wearable/yw01.webp",
    imageAlt: "YW01 wrist pulse oximeter with its external finger sensor",
    href: "/products/wearable-monitoring",
    cta: "View Wearable Devices",
    relatedLink: { label: "Wearable temperature patch", href: "/products/wearable-monitoring#temperature-patch" },
  },
];

const heroModels = [
  {
    label: "YM201 Fingertip Oximeter",
    image: pulseOximeterImages.YM201,
    alt: "YM201 fingertip pulse oximeter",
    sizes: "(min-width: 1280px) 350px, (min-width: 1024px) 27vw, (min-width: 640px) 420px, 51vw",
  },
  {
    label: "YP7202 BP Monitor",
    image: "/products/blood-pressure/yp7202.webp",
    alt: "YP7202 upper-arm blood pressure monitor",
    sizes: "(min-width: 640px) 290px, 44vw",
  },
  {
    label: "YW01 Wrist Oximeter",
    image: "/products/wearable/yw01.webp",
    alt: "YW01 wrist pulse oximeter with its external finger sensor",
    sizes: "(min-width: 640px) 290px, 44vw",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.yimilife.com/#webpage",
      url: "https://www.yimilife.com/",
      name: metadata.title,
      description: metadata.description,
      isPartOf: { "@id": "https://www.yimilife.com/#website" },
      about: { "@id": "https://www.yimilife.com/#organization" },
    },
    {
      "@type": "ItemList",
      name: "YimiLife product portfolio",
      itemListElement: productFamilies.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: item.title,
          description: item.description,
          url: "https://www.yimilife.com" + item.href,
          brand: { "@type": "Brand", name: "YimiLife" },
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

function HeroProducts() {
  return (
    <div className="grid aspect-[1.65] grid-cols-[1.3fr_1fr] grid-rows-2 gap-2.5 sm:gap-4">
      {heroModels.map((model, index) => (
        <figure key={model.image} className="grid grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm first:row-span-2">
          <div className="relative m-1 min-h-0 sm:m-2">
            <Image
              src={model.image}
              alt={model.alt}
              fill
              loading="eager"
              fetchPriority={index === 0 ? "high" : undefined}
              sizes={model.sizes}
              className="object-contain"
            />
          </div>
          <figcaption className="px-1.5 pb-2 text-center text-[11px] leading-tight font-semibold text-copy sm:px-3 sm:pb-3 sm:text-sm">
            {model.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function ProductCard({ item }: { item: (typeof productFamilies)[number] }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="relative aspect-[16/9] border-b border-line bg-white">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1024px) 390px, (min-width: 640px) 44vw, 90vw"
          className="object-contain p-3"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-copy">{item.description}</p>
        {item.relatedLink && (
          <Link
            href={item.relatedLink.href}
            className="mt-1 inline-flex min-h-11 w-fit items-center text-sm font-medium text-brand-800 underline decoration-brand-300 underline-offset-4 hover:decoration-current"
          >
            {item.relatedLink.label}
          </Link>
        )}
        <div className="mt-auto pt-2">
          <Link
            href={item.href}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4"
          >
            {item.cta}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <main className="bg-canvas text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-brand-100 bg-gradient-to-br from-white via-canvas to-brand-100">
        <div className="site-container grid items-center gap-7 py-9 sm:gap-10 sm:py-14 lg:grid-cols-[0.93fr_1.07fr] lg:gap-14 lg:py-16">
          <div>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight [text-wrap:balance] sm:text-5xl xl:text-[3.65rem] xl:leading-[1.05]">
              Medical Device OEM/ODM Manufacturer
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-copy sm:mt-5 sm:text-lg sm:leading-8">
              YimiLife makes pulse oximeters, blood pressure monitors and wearable monitoring devices for healthcare brands and distributors.
            </p>
            <div className="mt-6 grid gap-2.5 min-[440px]:flex min-[440px]:flex-wrap sm:mt-8">
              <Link href="#products" className="button-primary gap-2">
                Explore Products <ArrowIcon />
              </Link>
              <Link href="/contact#project-inquiry" className="button-secondary">
                Discuss Your Project
              </Link>
            </div>
          </div>
          <HeroProducts />
        </div>
      </section>

      <section id="products" className="site-section-compact scroll-mt-24" aria-labelledby="product-families">
        <div className="site-container">
          <h2 id="product-families" className="scroll-mt-24 text-3xl font-semibold tracking-tight sm:text-4xl">
            Product Portfolio
          </h2>
          <div className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {productFamilies.map((item) => <ProductCard key={item.href} item={item} />)}
          </div>
          <AdditionalProductLinks />
        </div>
      </section>

      <section className="site-section-compact border-y border-line bg-white" aria-labelledby="manufacturing-title">
        <div className="site-container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="manufacturing-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Manufacturing &amp; Quality</h2>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 sm:gap-6">
              <div>
                <dt className="text-sm text-copy">Manufacturing site</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">2,000㎡</dd>
              </div>
              <div>
                <dt className="text-sm text-copy">Monthly capacity</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">300,000 <span className="text-sm font-medium">units</span></dd>
              </div>
            </dl>
            <p className="mt-4 text-sm font-semibold leading-6 text-ink">25+ FDA / MDR / NMPA certified models</p>
            <p className="mt-1 text-sm leading-6 text-copy">Fingertip pulse oximeters are 100% calibrated with Fluke simulator or test device.</p>
            <p className="mt-1 text-sm leading-6 text-copy">
              Standard fingertip oximeter orders have a 500-unit MOQ. Standard samples take 3 days, and production takes 21 days from receipt of advance payment.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              <Link href="/manufacturing-quality#quality-system" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                ISO 13485 Quality System <ArrowIcon />
              </Link>
              <Link href="/manufacturing-quality#credential-documents" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                Regulatory Documents <ArrowIcon />
              </Link>
              <Link href="/manufacturing-quality#ordering-terms" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                Fingertip Oximeter MOQ &amp; Lead Time <ArrowIcon />
              </Link>
            </div>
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

      <section className="site-container pb-12 lg:pb-16" aria-labelledby="inquiry-title">
        <div className="rounded-2xl bg-brand-700 p-6 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2 id="inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Discuss Your OEM/ODM Project</h2>
            <p className="mt-2 max-w-xl leading-7 text-brand-50">Tell us the product, target market and customization you need.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:shrink-0">
            <Link href="/contact#project-inquiry" className="button-primary-inverse gap-2">
              Start a Project Inquiry <ArrowIcon />
            </Link>
            <Link href="#products" className="button-secondary-inverse">Browse Product Models</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
