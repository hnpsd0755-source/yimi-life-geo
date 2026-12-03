import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { companyProfile } from "@/data/companyProfile";

const pageTitle = "About Shenzhen YimiLife | Engineering-Led Medical Device Manufacturer";
const pageDescription =
  "Learn about YimiLife’s medical device engineering, PulseMatrix™ signal platform, regulatory milestones and registered manufacturing site in Shenzhen.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "https://www.yimilife.com/about",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://www.yimilife.com/about",
    siteName: "YimiLife",
    type: "website",
  },
};

const engineeringCapabilities = [
  {
    title: "Hardware & Sensor Engineering",
    description: "Optical sensing, analog front-end design and board-level integration for vital-sign monitoring devices.",
  },
  {
    title: "Signal Processing & Firmware",
    description: "PPG signal acquisition and interpretation with PulseMatrix™, plus firmware and connectivity work for selected OEM/ODM projects.",
  },
  {
    title: "Enclosure Design & Tooling",
    description: "Device enclosure design, part-fit reviews and tooling for ODM projects.",
  },
  {
    title: "Quality & Regulatory Documentation",
    description: "ISO 13485 quality controls, product verification and regulatory document review by product and target market.",
  },
];

const technologyDirections = [
  { label: "PI 0.1% low-perfusion", href: "/technology#low-perfusion" },
  { label: "Performance under motion conditions", href: "/technology#motion-artifact" },
  { label: "SpO₂ performance across diverse skin pigmentation", href: "/technology#skin-pigmentation" },
];

const regulatoryMilestones = [
  {
    date: "2024-06-01",
    month: "June 2024",
    title: "China registration for fingertip pulse oximeters",
    scope: "Class II registration issued by the Guangdong Medical Products Administration.",
    number: "粤械注准20242070721",
    anchor: "china-documentation",
  },
  {
    date: "2024-10-25",
    month: "October 2024",
    title: "U.S. FDA 510(k) decision for pulse oximeters",
    scope: "The substantial equivalence decision letter lists 24 pulse oximeter models.",
    number: "K240092",
    anchor: "fda-documentation",
  },
  {
    date: "2025-04-08",
    month: "April 2025",
    title: "China registration for handheld pulse oximeters",
    scope: "The Class II registration certificate lists YH01 and YH02.",
    number: "粤械注准20252070501",
    anchor: "china-handheld-documentation",
  },
  {
    date: "2026-03-04",
    month: "March 2026",
    title: "ISO 13485:2016 quality system certificate",
    scope: "SGS United Kingdom Ltd certificate, Issue 2, for the design, manufacture and distribution of oximeters and upper-arm blood pressure monitors.",
    number: "CN25/00008755",
    anchor: "iso-13485",
  },
  {
    date: "2026-04-02",
    month: "April 2026",
    title: "EU MDR quality management system certificate",
    scope: "SGS Fimko Oy certificate under Annex IX (I and III). Device scope is listed in the certificate attachment.",
    number: "FI26/1008021",
    anchor: "eu-mdr-documentation",
  },
  {
    date: "2026-07-24",
    month: "July 2026",
    title: "China registration for upper-arm blood pressure monitors",
    scope: "The Class II registration certificate lists YP7101, YP7201 and YP7202.",
    number: "粤械注准20262070786",
    anchor: "china-blood-pressure-documentation",
  },
];

const productionSteps = [
  "Incoming inspection",
  "PCBA process control and assembly",
  "Functional testing",
  "Batch traceability",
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
      mainEntity: { "@id": "https://www.yimilife.com/#organization" },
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
  const { address } = companyProfile;

  return (
    <main className="bg-canvas text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-800 bg-gradient-to-br from-slate-950 to-cyan-950 text-white">
        <div className="site-container grid items-center gap-6 py-9 sm:gap-8 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14 lg:py-16">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl xl:text-[3.65rem] xl:leading-[1.05]">
              About YimiLife
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              {companyProfile.legalName} is a medical device manufacturer in Shenzhen, China. We design and manufacture pulse oximeters, upper-arm blood pressure monitors and wearable monitoring devices for healthcare brands and distributors.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-white/20 bg-white/8 p-4 sm:gap-x-6 sm:p-6">
            <div>
              <dt className="text-sm text-slate-200">Founded</dt>
              <dd className="mt-1 text-base font-semibold sm:text-lg">
                <time dateTime={companyProfile.foundingDate}>{companyProfile.foundingDateDisplay}</time>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-200">Manufacturing location</dt>
              <dd className="mt-1 text-base font-semibold sm:text-lg">Pingshan, Shenzhen</dd>
            </div>
            <div className="col-span-2 border-t border-white/20">
              <dt className="sr-only">Regulatory records</dt>
              <dd>
                <Link href="#regulatory-milestones" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-100 hover:underline hover:underline-offset-4">
                  View Regulatory Milestones <ArrowIcon />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="engineering" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="engineering-title">
        <div className="site-container">
          <h2 id="engineering-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Engineering &amp; R&amp;D</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringCapabilities.map((capability) => (
              <article key={capability.title} className="rounded-xl border border-line bg-canvas p-4 sm:p-5">
                <h3 className="text-lg font-semibold tracking-tight">{capability.title}</h3>
                <p className="mt-2 text-sm leading-6 text-copy">{capability.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-2 rounded-xl border border-brand-200 bg-brand-50 p-4 sm:p-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-6">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">PulseMatrix™ Signal Platform</h3>
              <p className="mt-1 text-sm leading-6 text-copy">Three engineering focus areas for SpO₂ signal acquisition and interpretation.</p>
            </div>
            <ul className="divide-y divide-brand-200">
              {technologyDirections.map((direction) => (
                <li key={direction.href}>
                  <Link href={direction.href} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-semibold leading-6 text-brand-800 hover:underline hover:underline-offset-4">
                    {direction.label} <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="quality-compliance" className="site-section-compact scroll-mt-28 border-y border-line" aria-labelledby="regulatory-milestones">
        <div className="site-container">
          <h2 id="regulatory-milestones" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Regulatory &amp; Quality Milestones</h2>
          <ol className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {regulatoryMilestones.map((milestone) => (
              <li key={milestone.number} className="grid items-start gap-x-6 gap-y-1 px-4 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:px-6 lg:grid-cols-[7rem_minmax(0,1fr)_12rem] lg:items-center">
                <time dateTime={milestone.date} className="text-sm font-semibold text-brand-800">{milestone.month}</time>
                <div>
                  <h3 className="text-base font-semibold leading-6">{milestone.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-copy">{milestone.scope}</p>
                </div>
                <Link
                  href={"/manufacturing-quality#" + milestone.anchor}
                  aria-label={"View " + milestone.title + ", " + milestone.number}
                  className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-brand-800 underline decoration-brand-300 underline-offset-4 hover:decoration-current sm:col-start-2 lg:col-start-3"
                >
                  {milestone.number} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="manufacturing-facility" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="factory-title">
        <div className="site-container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="factory-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Shenzhen Manufacturing Facility</h2>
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

            <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm leading-6 text-copy sm:grid-cols-2">
              {productionSteps.map((step) => (
                <li key={step} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {step}
                </li>
              ))}
            </ul>

            <p className="mt-3 text-sm leading-6 text-copy">
              Pulse oximeters are{" "}
              <Link href="/manufacturing-quality#production-calibration" className="font-semibold text-brand-800 underline underline-offset-4">
                100% calibrated with Fluke simulator
              </Link>.
            </p>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-sm font-semibold">Registered and production address</p>
              <address className="mt-1 text-sm leading-6 text-copy not-italic">
                {address.streetAddress}<br />
                {address.addressLocality}, {address.addressRegion} {address.postalCode}, China
              </address>
              <Link href="/manufacturing-quality#china-blood-pressure-documentation" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:underline hover:underline-offset-4">
                View the Registration Record <ArrowIcon />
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

      <section className="site-section-compact border-t border-brand-100 bg-brand-50" aria-labelledby="inquiry-title">
        <div className="site-container flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Talk to YimiLife</h2>
            <p className="mt-2 text-sm text-copy">B2B inquiries <a href={"mailto:" + companyProfile.email} className="font-semibold text-brand-800 underline underline-offset-4">{companyProfile.email}</a></p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/oem-odm" className="button-secondary">Explore OEM/ODM Services</Link>
            <Link href="/manufacturing-quality#quality-system" className="button-secondary">View Quality Documents</Link>
            <Link href="/contact#project-inquiry" className="button-primary gap-2">
              Start a Project Inquiry <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
