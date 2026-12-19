import { breadcrumbs } from "@/data/breadcrumbs";
import { fingertipMOQ, productionStart, productionTime, sampleStart, sampleTime, shippingNote, smallOrderNote } from "@/data/fingertipOrdering";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { bloodPressureMonitorModels } from "@/data/bloodPressureMonitorModels";
import { handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { getProductInquiryHref, wearablePulseOximeterModels } from "@/data/productInquiries";
import { thermometerModels } from "@/data/thermometerModels";
import { nebulizerModels } from "@/data/nebulizerModels";
import { spo2Modules } from "@/data/spo2Modules";
import { fdaK240092ModelNames, regulatoryDirectory, regulatoryMilestones } from "@/data/regulatoryRecords";
import { companyProfile } from "@/data/companyProfile";
import { getPulseOximeterDetailHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import type { ReactNode } from "react";
import { QualitySystemDocuments, RegulatoryDocuments } from "./RegulatoryDocuments";

const { address, addressChinese } = companyProfile;

const pageTitle = "Medical Device Manufacturing & Quality Control | YimiLife";
const pageDescription =
  "Explore assembly, testing and calibration at YimiLife. Review ISO 13485 records and find FDA 510(k), EU MDR and NMPA documents by model and market.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: siteUrl("/manufacturing-quality"),
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteUrl("/manufacturing-quality"),
    siteName: "YimiLife",
    type: "website",
  },
};

const qualityUrl = siteUrl("/manufacturing-quality");
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": qualityUrl + "#webpage",
  url: qualityUrl,
  name: "Manufacturing & Quality",
  description: pageDescription,
  isPartOf: { "@id": siteUrl("/#website") },
  publisher: { "@id": siteUrl("/#organization") },
  about: { "@id": siteUrl("/#organization") },
  breadcrumb: breadcrumbs([{ name: "Manufacturing & Quality", href: qualityUrl }]),
  hasPart: [
    ["manufacturing-operations", "Manufacturing in Shenzhen"],
    ["production-calibration", "Production Testing & Calibration"],
    ["documents-by-model", "Find Documents by Model"],
    ["outgoing-inspection", "Can I review the outgoing inspection plan?"],
  ].map(([anchor, name]) => ({
    "@type": "WebPageElement",
    "@id": qualityUrl + "#" + anchor,
    url: qualityUrl + "#" + anchor,
    name,
  })),
  mainEntity: {
    "@type": "ItemList",
    "@id": qualityUrl + "#credential-documents",
    name: "Quality and regulatory documents",
    numberOfItems: regulatoryMilestones.length,
    itemListElement: regulatoryMilestones.map(({ title, scope, number, anchor, fileName }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "DigitalDocument",
        "@id": qualityUrl + "#" + anchor,
        url: qualityUrl + "#" + anchor,
        name: title,
        description: scope,
        identifier: number,
        encoding: {
          "@type": "MediaObject",
          contentUrl: siteUrl(`${regulatoryDirectory}/${fileName}.pdf`),
          encodingFormat: "application/pdf",
        },
        about: { "@id": siteUrl("/#organization") },
      },
    })),
  },
};

type IconProps = {
  className?: string;
};

function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">
      {children}
    </span>
  );
}

type Workstation = {
  title: string;
  review: string;
  photo: { src: string; alt: string };
};

const workstations: Workstation[] = [
  {
    title: "Pulse Oximeter",
    photo: {
      src: "/manufacturing-quality/test-workstations/pulse-oximeter.webp",
      alt: "Technician testing a fingertip pulse oximeter with a simulator on the production line",
    },
    review: "Review simulated SpO₂ and pulse rate checks for the selected model.",
  },
  {
    title: "Blood Pressure Monitor",
    photo: {
      src: "/manufacturing-quality/test-workstations/blood-pressure-monitor.webp",
      alt: "Technician testing a digital blood pressure monitor with a pressure simulator",
    },
    review: "Ask about cuff pressure readings and inflation and deflation checks.",
  },
];

const listedFingertipModels = pulseOximeterModels
  .map(({ model }) => model)
  .filter((model) => fdaK240092ModelNames.has(model))
  .sort();

const sharedDocumentGroups = [
  {
    title: "Fingertip Pulse Oximeters",
    models: pulseOximeterModels.filter(({ model }) => !fdaK240092ModelNames.has(model)),
    href: "/products/fingertip-pulse-oximeter#model-documents",
  },
  {
    title: "Upper-Arm Blood Pressure Monitors",
    models: bloodPressureMonitorModels,
    href: "/products/blood-pressure-monitor#model-documents",
  },
  {
    title: "Handheld Pulse Oximeters",
    models: handheldPulseOximeterModels,
    href: "/products/handheld-pulse-oximeter#model-documents",
  },
];

const requestGroups = [
  { title: "Wearable Pulse Oximeters", product: "pulse-oximeter", models: wearablePulseOximeterModels },
  { title: "Clinical Thermometers", product: "wearable-temperature-patch", models: thermometerModels.map(({ model }) => model) },
  { title: "Nebulizers", product: "nebulizers", models: nebulizerModels.map(({ id }) => id) },
  { title: "SpO₂ Modules", product: "monitoring-modules", models: spo2Modules.map(({ model }) => model) },
] as const;

const modelLinkClass = "inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-2.5 text-sm font-semibold text-brand-800 hover:border-brand-500 hover:bg-brand-50";

function DocumentsByModel() {
  return (
    <section id="documents-by-model" className="site-container scroll-mt-28 pb-8 sm:pb-12 lg:pb-16" aria-labelledby="documents-by-model-title">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 id="documents-by-model-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Find Documents by Model</h2>
        <Link href="#credential-documents" className="text-link underline">Browse by market <ArrowIcon className="ml-2 size-4" /></Link>
      </div>
      <div className="mt-4 grid divide-y divide-line rounded-2xl border border-line bg-white lg:grid-cols-[1fr_1fr_1.15fr] lg:divide-x lg:divide-y-0">
        <div className="min-w-0 p-4 sm:p-5">
          <h3 className="text-lg font-semibold">Model-specific links</h3>
          <p className="mt-1 text-sm leading-6 text-copy">Fingertip pulse oximeters listed in the FDA 510(k) decision letter K240092.</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {listedFingertipModels.map((model) => (
              <li key={model}>
                <Link href={getPulseOximeterDetailHref(model) + "#model-documents"} aria-label={`${model} documents including K240092`} className={modelLinkClass}>
                  {model}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 p-4 sm:p-5">
          <h3 className="text-lg font-semibold">Shared documents</h3>
          <p className="mt-1 text-sm leading-6 text-copy">Check each document for the exact models and markets it covers.</p>
          <ul className="mt-2 divide-y divide-line">
            {sharedDocumentGroups.map(({ title, models, href }) => (
              <li key={title}>
                <Link href={href} className="group flex min-h-11 items-center justify-between gap-2 py-3 text-sm">
                  <span>
                    <span className="block font-semibold text-brand-800 group-hover:underline">{title}</span>
                    <span className="mt-1 block text-copy">
                      {models.map(({ model }) => model).join(" · ")}
                    </span>
                  </span>
                  <ArrowIcon className="size-4 shrink-0 text-brand-800" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 p-4 sm:p-5">
          <h3 className="text-lg font-semibold">Request documents</h3>
          <p className="mt-1 text-sm leading-6 text-copy">Select a model to ask which documents are available for your market.</p>
          {requestGroups.map(({ title, product, models }) => (
            <div key={product} className="mt-3">
              <h4 className="text-sm font-semibold">{title}</h4>
              <ul className={product === "nebulizers" ? "mt-1.5 grid grid-cols-2 gap-1.5 [&_a]:w-full" : "mt-1.5 flex flex-wrap gap-1.5"}>
                {models.map((model) => (
                  <li key={model}>
                    <Link href={getProductInquiryHref(product, model, product === "monitoring-modules" ? "module-documents" : "documents")}
                      aria-label={`Request documents for ${model}`} className={modelLinkClass}>
                      {model}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductionTesting() {
  return (
    <section
      id="production-calibration"
      aria-labelledby="test-workstations"
      className="site-container scroll-mt-28 pb-8 sm:pb-12 lg:pb-16"
    >
      <h2 id="test-workstations" className="scroll-mt-28 text-3xl font-semibold tracking-tight text-slate-950">
        Production Testing &amp; Calibration
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        We calibrate every fingertip pulse oximeter with a Fluke simulator. Production calibration alone does not establish clinical accuracy.
      </p>
      <div className="site-card-grid mt-5 md:grid-cols-2">
        {workstations.map(({ title, review, photo }) => (
          <EvidenceCard key={title} as="figure" media={
            <div className="relative aspect-[3/2]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          }>
            <span className="block text-sm font-semibold text-ink">{title}</span>
            <span className="mt-1 block text-sm leading-5 text-copy">{review}</span>
          </EvidenceCard>
        ))}
      </div>
    </section>
  );
}

export default function ManufacturingQualityPage() {
  return (
    <main className="min-h-screen bg-[#f7fafb] text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="border-b border-slate-200 bg-slate-950">
        <div className="site-container py-9 text-white sm:py-20 lg:py-24">
          <div className="max-w-4xl">
            <Badge>Manufacturing & Quality</Badge>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
              Manufacturing & Quality
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 md:text-lg">
              See how YimiLife assembles, calibrates and inspects medical
              devices. Review our quality system and documents by product and market.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              <Link
                href="#manufacturing-operations"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                View Production &amp; Testing
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="#documents-by-model"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                Documents by Model
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="#credential-documents"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                Documents by Market
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="#quality-system"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                View Quality System
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="manufacturing-operations" className="site-container site-section-compact scroll-mt-28">
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
          <Image
            src="/homepage/P2/selected/manufacturing-production-line.jpg"
            alt="Staff at an assembly line in the YimiLife manufacturing facility"
            width={1800}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
          <div className="self-center p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Manufacturing in Shenzhen
            </h2>
            <address className="mt-3 text-sm leading-6 text-copy not-italic">
              {address.streetAddress}<br />
              {address.addressLocality}, {address.addressRegion} {address.postalCode}, China
              <span lang="zh-CN" className="mt-2 block">{addressChinese}</span>
            </address>
            <div id="ordering-terms" className="mt-6 scroll-mt-28 border-t border-slate-200 pt-5">
              <h3 className="text-lg font-semibold text-slate-950">MOQ &amp; Lead Time</h3>
              <p className="mt-1 text-sm text-slate-600">Fingertip pulse oximeters</p>
              <dl className="mt-3 divide-y divide-line text-sm leading-6">
                {[
                  ["Standard products", fingertipMOQ.standard],
                  ["Logo printing, startup logo, lens color or custom box and manual", fingertipMOQ.branding],
                  ["Custom housing color, with or without logo and packaging", fingertipMOQ.housing],
                ].map(([option, minimum]) => (
                  <div key={option} className="flex items-baseline justify-between gap-4 py-2">
                    <dt className="text-slate-600">{option}</dt>
                    <dd className="shrink-0 font-semibold text-slate-950">{minimum}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-6 text-slate-600">{smallOrderNote}</p>
              <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm leading-6">
                {[
                  ["Standard samples", `${sampleTime} ${sampleStart}`],
                  ["Custom samples", "Timing depends on the project and starts when you approve the artwork."],
                  ["Standard bulk orders", `${productionTime} ${productionStart}`],
                  ["OEM orders", "We confirm the schedule based on your customization requirements."],
                ].map(([order, timing]) => (
                  <div key={order} className="grid gap-x-3 sm:grid-cols-[2fr_3fr]">
                    <dt className="font-medium text-slate-950">{order}</dt>
                    <dd className="text-slate-600">{timing}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-6 text-slate-600">{shippingNote}</p>
              <Link
                href="/contact?product=pulse-oximeter&request=moq-lead-time#project-inquiry"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4"
              >
                Request MOQ &amp; Lead Time
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <Image
          src="/manufacturing-quality/production-floor-overview.png"
          alt="Two views of staff at YimiLife assembly line workstations in Shenzhen"
          width={1672}
          height={941}
          sizes="(min-width: 1280px) 1216px, (min-width: 1024px) calc(100vw - 64px), calc(100vw - 48px)"
          className="mt-5 h-auto w-full rounded-2xl border border-slate-200"
        />
      </section>

      <ProductionTesting />
      <DocumentsByModel />
      <RegulatoryDocuments />
      <QualitySystemDocuments />

      <section id="outgoing-inspection" className="site-container scroll-mt-28 pb-8 sm:pb-16 lg:pb-24">
        <div className="rounded-2xl bg-[#075e63] p-8 text-white shadow-xl md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Can I review the outgoing inspection plan?
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-cyan-50">
                Share your model and destination market to review the proposed
                checks for function, appearance and packaging. Include any AQL
                sampling criteria or batch traceability records you need.
              </p>
            </div>
            <Link
              href="/contact?request=quality-documents#project-inquiry"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#075e63] transition hover:bg-cyan-50"
            >
              Request Quality or Model Documents
              <ArrowIcon className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
