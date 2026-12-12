import { historicalRegulatoryMilestones } from "@/data/regulatoryRecords";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { companyProfile } from "@/data/companyProfile";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";

const factoryMapEmbedUrl = "https://www.google.com/maps?" + new URLSearchParams({
  q: "友利通科技园 深圳市坪山区青松路56号",
  z: "17",
  hl: "en",
  output: "embed",
});

const pageTitle = "About Shenzhen YimiLife | Engineering-Led Medical Device Manufacturer";
const pageDescription =
  "Meet YimiLife’s Shenzhen medical device manufacturing and engineering team, explore our company history, and see how a private-label pulse oximeter project went from sample to production.";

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

const technologyDirections = [
  { label: "PI 0.1% low-perfusion", href: "/technology#low-perfusion" },
  { label: "Performance under motion conditions", href: "/technology#motion-artifact" },
  { label: "SpO₂ performance across diverse skin pigmentation", href: "/technology#skin-pigmentation" },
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
        <div className="mx-auto max-w-4xl">
          <h2 id="factory-title" className="mb-5 text-3xl font-semibold tracking-tight sm:text-4xl">Shenzhen Manufacturing Facility</h2>
          <EvidenceCard as="figure" media={
            <div className="relative aspect-[3/2]">
              <Image
                src="/about/manufacturing/pingshan-facility-overview.png"
                alt="Youlitong Technology Industrial Park exterior and YimiLife production and testing workstations"
                fill
                loading="eager"
                sizes="(min-width: 944px) 896px, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
          }>
            <p className="text-sm font-semibold text-ink">Youlitong Industrial Park and YimiLife production areas</p>
          </EvidenceCard>
        </div>
      </div>
    </section>
  );
}

function RegulatoryEvidence() {
  return (
    <section id="quality-compliance" className="site-section-compact scroll-mt-28 border-y border-line" aria-labelledby="regulatory-milestones">
      <div className="site-container">
        <h2 id="regulatory-milestones" className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">Quality &amp; Regulatory Records</h2>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <CompactLinkCard
            title="ISO 13485 Quality System"
            href="/manufacturing-quality#iso-13485"
          />
          <CompactLinkCard
            title="Find Documents by Market"
            href="/manufacturing-quality#credential-documents"
          />
          <CompactLinkCard
            id="documents-by-model"
            title="Find Documents by Model"
            href="/manufacturing-quality#documents-by-model"
          />
        </div>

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
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5 sm:p-7">
          <h2 id="about-case-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Private-Label Pulse Oximeter Project</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-copy sm:text-base">
            A buyer requested a blue housing and branded packaging. After reviewing the project documents and confirming the sample revision, the buyer approved mass production in writing.
          </p>
          <Link href="/case-studies#private-label-pulse-oximeter" className={linkClass}>
            Read the Case and Buyer Emails <ArrowIcon />
          </Link>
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

      <section id="company-profile" className="scroll-mt-28 border-b border-slate-800 bg-gradient-to-br from-slate-950 to-cyan-950 text-white">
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
              <iframe
                src={factoryMapEmbedUrl}
                title="Google Maps for Youlitong Technology Industrial Park, Shenzhen"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="mt-3 block h-56 w-full rounded-lg border border-white/20 bg-slate-100 sm:h-64"
              />
            </div>
          </div>
        </div>
      </section>

      <ManufacturingFacility />

      <section id="team" className="site-section-compact scroll-mt-28 border-t border-line bg-canvas" aria-labelledby="team-title">
        <div className="site-container grid items-center gap-5 md:grid-cols-[3fr_2fr] lg:gap-10">
          <div className="md:col-start-2 md:row-start-1">
            <h2 id="team-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Our Team</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-copy sm:text-base">
              Our Shenzhen team works across product engineering, manufacturing and quality control. We review project requirements with customers, prepare samples and test devices during production.
            </p>
          </div>
          <Image
            src="/about/engineering/yimilife-team.jpg"
            alt="YimiLife team members gathered outdoors for a group photo"
            width={1536}
            height={1024}
            sizes="(min-width: 1280px) 710px, (min-width: 768px) 56vw, calc(100vw - 48px)"
            className="h-auto w-full rounded-xl border border-line md:col-start-1 md:row-start-1"
          />
        </div>
      </section>

      <section id="engineering" className="site-section-compact scroll-mt-28 bg-white" aria-labelledby="engineering-title">
        <div className="site-container grid items-center gap-5 md:grid-cols-[2fr_3fr] lg:gap-10">
          <div>
            <h2 id="engineering-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Engineering &amp; R&amp;D</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-copy sm:text-base">
              Our engineering work covers optical sensing, firmware and enclosure design for OEM/ODM projects.
            </p>
          </div>
          <EvidenceCard as="figure" media={
            <Image
              src="/about/engineering/oximeter-enclosure-design.jpg"
              alt="Engineer working on a 3D model of a fingertip pulse oximeter enclosure"
              width={1536}
              height={1024}
              sizes="(min-width: 1280px) 710px, (min-width: 768px) 56vw, calc(100vw - 48px)"
              className="h-auto w-full"
            />
          }>
            <p className="text-sm font-semibold text-ink">Fingertip pulse oximeter enclosure design in CAD</p>
          </EvidenceCard>
        </div>
      </section>

      <section id="pulsematrix" className="site-section-compact scroll-mt-28 border-t border-brand-100 bg-brand-50" aria-labelledby="pulsematrix-title">
        <div className="site-container grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-10">
          <div>
            <h2 id="pulsematrix-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">PulseMatrix™ Signal Platform</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-copy sm:text-base">Three engineering focus areas for SpO₂ signal acquisition and interpretation.</p>
          </div>
          <ul className="divide-y divide-brand-200 border-y border-brand-200">
            {technologyDirections.map((direction) => (
              <li key={direction.href}>
                <Link href={direction.href} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-semibold leading-6 text-brand-800 hover:underline hover:underline-offset-4">
                  {direction.label} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RegulatoryEvidence />
      <PrivateLabelCase />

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
              href="/manufacturing-quality#credential-documents"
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
