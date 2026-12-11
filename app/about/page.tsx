import { historicalRegulatoryMilestones, regulatoryMilestones } from "@/data/regulatoryRecords";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { companyProfile } from "@/data/companyProfile";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref, pulseOximeterModels } from "@/data/pulseOximeterModels";

const pageTitle = "About Shenzhen YimiLife | Engineering-Led Medical Device Manufacturer";
const pageDescription =
  "See YimiLife’s Shenzhen manufacturing and testing facilities, check regulatory documents by market and model, and review a private-label pulse oximeter project.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: siteUrl("/about"),
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteUrl("/about"),
    siteName: "YimiLife",
    type: "website",
  },
};

const engineeringPhotos = [
  {
    caption: "Fingertip pulse oximeter enclosure design in CAD",
    src: "/about/engineering/oximeter-enclosure-design.jpg",
    alt: "Engineer working on a 3D model of a fingertip pulse oximeter enclosure",
  },
  {
    caption: "YimiLife team photo",
    src: "/about/engineering/yimilife-team.jpg",
    alt: "YimiLife team members gathered outdoors for a group photo",
  },
];

const technologyDirections = [
  { label: "PI 0.1% low-perfusion", href: "/technology#low-perfusion" },
  { label: "Performance under motion conditions", href: "/technology#motion-artifact" },
  { label: "SpO₂ performance across diverse skin pigmentation", href: "/technology#skin-pigmentation" },
];

const testingPhotos = [
  {
    title: "Fingertip Pulse Oximeter",
    src: "/manufacturing-quality/test-workstations/pulse-oximeter.webp",
    alt: "Technician checking a fingertip pulse oximeter with a Fluke simulator",
  },
  {
    title: "Blood Pressure Monitor",
    src: "/manufacturing-quality/test-workstations/blood-pressure-monitor.webp",
    alt: "Technician checking an upper-arm blood pressure monitor with a pressure simulator",
  },
];

const markets = [
  {
    title: "United States",
    summary: "FDA 510(k) decision letter and model list for pulse oximeters.",
    records: [{ anchor: "fda-documentation", label: "Pulse oximeters" }],
  },
  {
    title: "European Union",
    summary: "EU MDR certificate attachment with device families and model numbers.",
    records: [{ anchor: "eu-mdr-documentation", label: "Pulse oximeters and blood pressure monitors" }],
  },
  {
    title: "China",
    summary: "NMPA registration records by product family.",
    records: [
      { anchor: "china-documentation", label: "Fingertip pulse oximeters" },
      { anchor: "china-handheld-documentation", label: "Handheld pulse oximeters" },
      { anchor: "china-blood-pressure-documentation", label: "Upper-arm blood pressure monitors" },
    ],
  },
];

const documentNumbers = Object.fromEntries(regulatoryMilestones.map(({ anchor, number }) => [anchor, number]));

const modelGroups = [
  {
    title: "Fingertip Pulse Oximeters",
    models: pulseOximeterModels.map(({ model }) => ({
      model,
      href: `${getPulseOximeterDetailHref(model)}#model-documents`,
    })),
  },
  {
    title: "Upper-Arm Blood Pressure Monitors",
    models: bloodPressureMonitorModels.map(({ model }) => ({
      model,
      href: `${getBloodPressureMonitorDetailHref(model)}#model-documents`,
    })),
  },
];

const linkClass = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 underline decoration-brand-300 underline-offset-4 hover:decoration-current";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": siteUrl("/about#webpage"),
      url: siteUrl("/about"),
      name: "About YimiLife",
      description: pageDescription,
      isPartOf: { "@id": siteUrl("/#website") },
      about: { "@id": siteUrl("/#organization") },
      mainEntity: { "@id": siteUrl("/#organization") },
      publisher: { "@id": siteUrl("/#organization") },
    },
    {
      "@type": "BreadcrumbList",
      "@id": siteUrl("/about#breadcrumb"),
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
        { "@type": "ListItem", position: 2, name: "About", item: siteUrl("/about") },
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

function ManufacturingFacility() {
  return (
    <section id="manufacturing-facility" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="factory-title">
      <div className="site-container">
        <h2 id="factory-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Shenzhen Manufacturing Facility</h2>
        <div className="mt-5 grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
          <EvidenceCard as="figure" media={
            <div className="relative aspect-[3/2]">
              <Image
                src="/about/manufacturing/pingshan-facility-overview.png"
                alt="Youlitong Technology Industrial Park exterior and YimiLife production and testing workstations"
                fill
                loading="eager"
                sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
          }>
            <p className="text-sm font-semibold text-ink">Youlitong Industrial Park and YimiLife production areas</p>
          </EvidenceCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {testingPhotos.map(({ title, src, alt }) => (
              <EvidenceCard key={src} as="figure" media={
                <div className="relative aspect-video">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, (min-width: 640px) calc(50vw - 32px), calc(100vw - 48px)"
                    className="object-cover"
                  />
                </div>
              }>
                <p className="text-sm font-semibold text-ink">{title}</p>
              </EvidenceCard>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-5">
          <p className="text-sm leading-6 text-copy">Pulse oximeters are 100% calibrated with Fluke simulator.</p>
          <Link href="/manufacturing-quality#production-calibration" className={linkClass}>
            View Testing &amp; Calibration <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function RegulatoryEvidence() {
  return (
    <section id="quality-compliance" className="site-section-compact scroll-mt-28 border-y border-line" aria-labelledby="regulatory-milestones">
      <div className="site-container">
        <h2 id="regulatory-milestones" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Regulatory Documents by Market and Model</h2>

        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          {markets.map(({ title, summary, records }) => (
            <CapabilityCard key={title} as="article" heading="h3" title={title} description={summary}>
              <ul className="mt-2">
                {records.map(({ anchor, label }) => (
                  <li key={anchor}>
                    <Link href={`/manufacturing-quality#${anchor}`} className={linkClass}>
                      <span>
                        {label}
                        <span className="block text-xs font-normal text-copy">{documentNumbers[anchor]}</span>
                      </span>
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
              </ul>
            </CapabilityCard>
          ))}
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <CompactLinkCard
            title="ISO 13485:2016 Quality System"
            description={`SGS certificate ${documentNumbers["iso-13485"]}`}
            href="/manufacturing-quality#iso-13485"
          />
          <CompactLinkCard
            title="Model &amp; Market Document Library"
            href="/manufacturing-quality#credential-documents"
          />
        </div>

        <details id="documents-by-model" className="mt-4 scroll-mt-28 rounded-xl border border-line bg-white">
          <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-semibold text-brand-800">Find Documents by Model</summary>
          <div className="grid gap-4 border-t border-line p-4 md:grid-cols-[1.45fr_0.8fr_0.8fr]">
            {modelGroups.map(({ title, models }) => (
              <div key={title} className="min-w-0">
                <h3 className="text-sm font-semibold">{title}</h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {models.map(({ model, href }) => (
                    <li key={model}>
                      <Link href={href} aria-label={`View documents for ${model}`} className="inline-flex min-h-11 items-center rounded-lg border border-line px-2.5 text-sm font-semibold text-brand-800 hover:border-brand-400">
                        {model}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-sm font-semibold">Handheld Pulse Oximeters</h3>
              <p className="mt-2 text-sm text-copy">YH01 and YH02</p>
              <div className="flex flex-wrap gap-x-4">
                <Link href="/manufacturing-quality#eu-mdr-documentation" className={linkClass}>EU MDR record</Link>
                <Link href="/manufacturing-quality#china-handheld-documentation" className={linkClass}>China registration</Link>
              </div>
            </div>
          </div>
        </details>

        <details id="earlier-regulatory-records" className="mt-3 scroll-mt-28 rounded-xl border border-line bg-white">
          <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-semibold text-brand-800">Earlier Regulatory &amp; Quality Records</summary>
          <ol className="divide-y divide-line border-t border-line px-4">
            {historicalRegulatoryMilestones.map(({ date, month, title, scope, number, sourceUrl }) => (
              <li key={number} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <time dateTime={date} className="text-sm font-semibold leading-6 text-brand-800">{month}</time>
                <div>
                  <h3 className="text-sm font-semibold leading-6">{title}</h3>
                  <p className="text-sm leading-6 text-copy">{scope}</p>
                  {sourceUrl ? (
                    <a href={sourceUrl} aria-label={`Read FDA decision letter ${number} (PDF)`} className={linkClass}>
                      {number} <ArrowIcon />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-copy">{number}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}

function PrivateLabelCase() {
  return (
    <section id="private-label-case" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="about-case-title">
      <div className="site-container">
        <div className="grid items-start gap-5 rounded-2xl border border-brand-200 bg-brand-50 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-9">
          <div>
            <h2 id="about-case-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Private-Label Pulse Oximeter Project</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-copy sm:text-base">
              A buyer requested a blue housing and branded packaging. After reviewing the project documents and confirming the sample revision, the buyer approved mass production in writing.
            </p>
            <Link href="/case-studies#private-label-pulse-oximeter" className={linkClass}>
              Read the Case and Buyer Emails <ArrowIcon />
            </Link>
          </div>
          <div className="border-t border-brand-200 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <h3 className="text-base font-semibold text-ink">Request a Quote for Your Brand</h3>
            <p className="mt-1 text-sm leading-6 text-copy">Share your target market and estimated first order.</p>
            <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary mt-3 w-full sm:w-auto">
              Request a Private-Label Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const { address } = companyProfile;

  return (
    <main className="bg-canvas text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-800 bg-gradient-to-br from-slate-950 to-cyan-950 text-white">
        <div className="site-container grid items-center gap-5 py-7 sm:gap-7 sm:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl xl:text-[3.65rem]">
              About YimiLife
            </h1>
            <p className="mt-3 text-base font-semibold sm:text-lg">{companyProfile.legalName}</p>
            <p lang="zh-CN" className="mt-1 text-sm text-slate-200">{companyProfile.legalNameChinese}</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
              We design and manufacture pulse oximeters, upper-arm blood pressure monitors and wearable monitoring devices for healthcare brands and distributors.
            </p>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/8 px-4 pt-4 sm:px-5">
            <dl className="grid grid-cols-[0.7fr_1fr_1.2fr] gap-2 border-b border-white/20 pb-3 sm:gap-4">
              <div>
                <dt className="text-xs text-slate-200 sm:text-sm">Founded</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">
                  <time dateTime={companyProfile.foundingDate} title={companyProfile.foundingDateDisplay}>{companyProfile.foundingDate.slice(0, 4)}</time>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-200 sm:text-sm">Factory area</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{companyProfile.manufacturingSiteArea}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-200 sm:text-sm">Monthly capacity</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">
                  {companyProfile.monthlyProductionCapacity} <span className="text-xs font-normal text-slate-200">units</span>
                </dd>
              </div>
            </dl>
            <div className="py-3">
              <p className="text-sm font-semibold">Registered and Production Address</p>
              <address className="mt-1 text-sm leading-5 text-slate-200 not-italic">
                {address.streetAddress}<br />
                {address.addressLocality}, {address.addressRegion} {address.postalCode}, China
              </address>
            </div>
            <Link href="#regulatory-milestones" className="inline-flex min-h-11 w-full items-center gap-2 border-t border-white/20 text-sm font-semibold text-cyan-100 hover:underline hover:underline-offset-4">
              Verify Regulatory Documents <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <ManufacturingFacility />
      <RegulatoryEvidence />
      <PrivateLabelCase />

      <section id="engineering" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="engineering-title">
        <div className="site-container">
          <h2 id="engineering-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Engineering &amp; R&amp;D</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-copy sm:text-base">
            Our engineering work covers optical sensing, firmware and enclosure design for OEM/ODM projects.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {engineeringPhotos.map(({ caption, src, alt }) => (
              <EvidenceCard key={src} as="figure" media={
                <div className="relative aspect-[3/2]">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 1280px) 600px, (min-width: 640px) calc(50vw - 32px), calc(100vw - 48px)"
                    className="object-cover"
                  />
                </div>
              }>
                <p className="text-sm font-semibold text-ink">{caption}</p>
              </EvidenceCard>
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

      <section id="contact-options" className="site-section-compact scroll-mt-28 border-t border-brand-100 bg-brand-50" aria-labelledby="inquiry-title">
        <div className="site-container">
          <h2 id="inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Contact &amp; Documents</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <CompactLinkCard
              title="Request a Private-Label Quote"
              description="Share your target market and first-order quantity for a fingertip pulse oximeter quote."
              href={getPulseOximeterInquiryHref(undefined, "quote")}
            />
            <CompactLinkCard
              title="View Quality Documents"
              description="Check which models and markets each document covers, and open the original files."
              href="/manufacturing-quality#quality-system"
            />
            <CompactLinkCard
              title="Email YimiLife"
              description={`Contact ${companyProfile.email} for other products or OEM/ODM questions.`}
              href={`mailto:${companyProfile.email}`}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
