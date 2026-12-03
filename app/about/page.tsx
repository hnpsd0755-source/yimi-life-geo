import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const pageDescription =
  "Meet YimiLife, a Shenzhen medical device OEM/ODM manufacturer. Explore our production facility, ISO 13485 quality system, PulseMatrix™ platform and private-label project experience.";

export const metadata: Metadata = {
  title: "Shenzhen Medical Device Manufacturer | About YimiLife",
  description: pageDescription,
  alternates: {
    canonical: "https://www.yimilife.com/about",
  },
  openGraph: {
    title: "Shenzhen Medical Device Manufacturer | About YimiLife",
    description: pageDescription,
    url: "https://www.yimilife.com/about",
    siteName: "YimiLife",
    type: "website",
  },
};

const productionSteps = [
  "Incoming inspection",
  "PCBA process control and assembly",
  "Functional testing and calibration",
  "Batch traceability",
];

const technologyDirections = [
  { label: "PI 0.1% low-perfusion", href: "/technology#low-perfusion" },
  { label: "Performance under motion conditions", href: "/technology#motion-artifact" },
  { label: "SpO₂ performance across diverse skin pigmentation", href: "/technology#skin-pigmentation" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.yimilife.com/about#webpage",
      url: "https://www.yimilife.com/about",
      name: "About YimiLife",
      description: pageDescription,
      isPartOf: { "@id": "https://www.yimilife.com/#website" },
      about: { "@id": "https://www.yimilife.com/#organization" },
      publisher: { "@id": "https://www.yimilife.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.yimilife.com/about#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.yimilife.com/" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://www.yimilife.com/about" },
      ],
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

export default function AboutPage() {
  return (
    <main className="bg-canvas text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-800 bg-gradient-to-br from-slate-950 to-cyan-950 text-white">
        <div className="site-container grid items-center gap-6 py-9 sm:gap-8 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-16">
          <div>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl xl:text-[3.65rem] xl:leading-[1.05]">
              About YimiLife
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Shenzhen YimiLife Technology Co., Ltd. is a medical device OEM/ODM manufacturer in Shenzhen, China. We make{" "}
              <Link href="/products/pulse-oximeter" className="text-cyan-100 underline decoration-white/45 underline-offset-4 hover:decoration-current">pulse oximeters</Link>,{" "}
              <Link href="/products/blood-pressure-monitor" className="text-cyan-100 underline decoration-white/45 underline-offset-4 hover:decoration-current">blood pressure monitors</Link> and{" "}
              <Link href="/products/wearable-monitoring" className="text-cyan-100 underline decoration-white/45 underline-offset-4 hover:decoration-current">wearable monitoring devices</Link>{" "}
              for healthcare brands and distributors.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-white/20 bg-white/8 p-4 sm:gap-x-6 sm:p-6">
            <div>
              <dt className="text-sm text-slate-200">Manufacturing site</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">2,000㎡</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-200">Monthly capacity</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">300,000 <span className="text-sm font-medium">units</span></dd>
            </div>
            <div className="col-span-2 border-t border-white/20">
              <dt className="sr-only">Quality system</dt>
              <dd>
                <Link href="/manufacturing-quality#quality-system" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-100 hover:underline hover:underline-offset-4">
                  ISO 13485 Quality System <ArrowIcon />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="site-section-compact bg-white" aria-labelledby="factory-title">
        <div className="site-container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="factory-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Manufacturing in Shenzhen</h2>
            <p className="mt-3 max-w-xl leading-7 text-copy">
              Our Shenzhen facility handles in-house production and quality control. Fingertip pulse oximeters are calibrated with a Fluke simulator.
            </p>
            <ul className="mt-4 grid gap-x-6 gap-y-2 border-y border-line py-4 text-sm leading-6 text-copy sm:grid-cols-2">
              {productionSteps.map((step) => (
                <li key={step} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {step}
                </li>
              ))}
            </ul>
            <Link href="/manufacturing-quality#manufacturing-operations" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
              View Manufacturing Operations <ArrowIcon />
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

      <section id="quality-compliance" className="site-section-compact scroll-mt-24 border-y border-line" aria-labelledby="quality-title">
        <div className="site-container">
          <h2 id="quality-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Quality &amp; Regulatory Documents</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:gap-5">
            <article className="flex flex-col rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="text-xl font-semibold tracking-tight">Quality System</h3>
              <p className="mt-2 text-sm leading-6 text-copy">
                Review the ISO 13485 certificate for YimiLife’s quality management system.
              </p>
              <div className="mt-auto pt-2">
                <Link href="/manufacturing-quality#quality-system" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                  View ISO 13485 Certificate <ArrowIcon />
                </Link>
              </div>
            </article>
            <article className="flex flex-col rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="text-xl font-semibold tracking-tight">Regulatory Documents</h3>
              <p className="mt-2 text-sm leading-6 text-copy">
                25+ FDA / MDR / NMPA certified models. Check the applicable documents for your product and target market.
              </p>
              <div className="mt-auto pt-2">
                <Link href="/manufacturing-quality#credential-documents" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                  Find Documents by Product and Market <ArrowIcon />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="site-section-compact bg-white" aria-labelledby="technology-title">
        <div className="site-container grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <h2 id="technology-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">PulseMatrix™ Signal Platform</h2>
            <p className="mt-3 max-w-lg leading-7 text-copy">
              YimiLife’s SpO₂ signal platform supports fingertip and wearable pulse oximeter development.
            </p>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-canvas px-4 sm:px-6">
            {technologyDirections.map((direction) => (
              <li key={direction.href}>
                <Link href={direction.href} className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm font-semibold leading-6 text-brand-800 hover:underline hover:underline-offset-4 sm:text-base">
                  {direction.label} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-section-compact border-y border-brand-100 bg-brand-50" aria-labelledby="project-title">
        <div className="site-container grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <h2 id="project-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">An OEM Project in Practice</h2>
            <p className="mt-3 max-w-xl leading-7 text-copy">
              A private-label pulse oximeter buyer requested a blue housing, branded packaging and the shorter spring from the black reference model.
            </p>
            <Link href="/oem-odm" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
              Explore OEM/ODM Services <ArrowIcon />
            </Link>
          </div>
          <article className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6">
            <h3 className="text-lg font-semibold">Buyer’s written approval</h3>
            <p className="mt-2 text-sm leading-6 text-copy sm:text-base sm:leading-7">
              The buyer reviewed the project documents and gave written approval to start mass production.
            </p>
            <Link href="/case-studies#buyer-email-excerpts" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
              Read the Buyer Email Excerpts <ArrowIcon />
            </Link>
          </article>
        </div>
      </section>

      <section className="site-section-compact bg-white" aria-labelledby="inquiry-title">
        <div className="site-container flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <h2 id="inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Discuss Your OEM/ODM Project</h2>
          <Link href="/contact#project-inquiry" className="button-primary shrink-0 gap-2">
            Start a Project Inquiry <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
