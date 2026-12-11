import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { bloodPressureMonitorModels, getBloodPressureMonitorDetailHref } from "@/data/bloodPressureMonitorModels";
import { getBuyingGuideHref, pulseOximeterGuideSlugs } from "@/data/pulseOximeterBuyingGuides";
import { getPulseOximeterDetailHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import type { ReactNode } from "react";
import { QualitySystemDocuments, RegulatoryDocuments } from "./RegulatoryDocuments";

const pageTitle = "ISO 13485, FDA 510(k) & EU MDR Documents | YimiLife";
const pageDescription =
  "Review YimiLife manufacturing operations, the ISO 13485 quality system, the FDA 510(k) decision letter, and EU MDR and NMPA documents by product and market.";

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

function ProductionTesting() {
  return (
    <section
      id="production-calibration"
      aria-labelledby="test-workstations"
      className="site-container scroll-mt-28 pb-12 lg:pb-16"
    >
      <h2 id="test-workstations" className="scroll-mt-28 text-3xl font-semibold tracking-tight text-slate-950">
        Production Testing &amp; Calibration
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        100% calibrated with Fluke simulator or test device.
      </p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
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
      <section className="border-b border-slate-200 bg-slate-950">
        <div className="site-container py-20 text-white lg:py-24">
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
                href="#quality-system"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                View Quality System
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="#credential-documents"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white"
              >
                View Regulatory Documents
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="manufacturing-operations" className="site-container scroll-mt-28 py-12 lg:py-16">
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
            <Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.manufacturing)} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              Fingertip Pulse Oximeter Manufacturing Process
            </Link>
            <Link href="/about#company-profile" className="flex min-h-11 w-fit items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
              Factory Address &amp; Capacity
            </Link>
            <div id="ordering-terms" className="mt-6 scroll-mt-28 border-t border-slate-200 pt-5">
              <h3 className="text-lg font-semibold text-slate-950">MOQ &amp; Lead Time</h3>
              <p className="mt-1 text-sm text-slate-600">Fingertip pulse oximeters</p>
              <dl className="mt-3 space-y-2 text-sm leading-6">
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                  <dt className="font-medium text-slate-950">Minimum order quantity (MOQ)</dt>
                  <dd className="text-slate-600">500 units</dd>
                </div>
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                  <dt className="font-medium text-slate-950">Standard sample</dt>
                  <dd className="text-slate-600">3 days</dd>
                </div>
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                  <dt className="font-medium text-slate-950">Customized sample</dt>
                  <dd className="text-slate-600">Lead time confirmed once artwork is finalized.</dd>
                </div>
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                  <dt className="font-medium text-slate-950">Production lead time</dt>
                  <dd className="text-slate-600">21 days from receipt of advance payment.</dd>
                </div>
              </dl>
              <Link
                href="/contact#project-inquiry"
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
      <QualitySystemDocuments />
      <RegulatoryDocuments />

      <section id="documents-by-model" className="site-container scroll-mt-28 pb-12 lg:pb-16" aria-labelledby="documents-by-model-title">
        <h2 id="documents-by-model-title" className="text-3xl font-semibold tracking-tight text-slate-950">Find Documents by Model</h2>
        <div className="mt-5 grid gap-5 rounded-xl border border-line bg-white p-4 md:grid-cols-[1.45fr_0.8fr_0.8fr] sm:p-5">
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
              <a href="/manufacturing-quality/documents/eu-mdr-qms.pdf#page=3" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">EU MDR device scope (PDF)</a>
              <a href="/manufacturing-quality/documents/cn-handheld-registration.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">China registration (PDF)</a>
            </div>
          </div>
        </div>
      </section>

      <section id="outgoing-inspection" className="site-container scroll-mt-28 pb-16 lg:pb-24">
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
              href="/contact#project-inquiry"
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
