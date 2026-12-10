import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBuyingGuideHref, pulseOximeterGuideSlugs } from "@/data/pulseOximeterBuyingGuides";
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
  deviceShape: string;
  displayShape: string;
  photo?: { src: string; alt: string };
};

const workstations: Workstation[] = [
  {
    title: "Pulse Oximeter",
    photo: {
      src: "/manufacturing-quality/test-workstations/pulse-oximeter.webp",
      alt: "Technician testing a fingertip pulse oximeter with a simulator on the production line",
    },
    review: "Review simulated SpO₂ and pulse rate checks for the selected model.",
    deviceShape: "h-12 w-[4.5rem] -rotate-12 rounded-2xl",
    displayShape: "h-4 w-8 rounded",
  },
  {
    title: "Blood Pressure Monitor",
    photo: {
      src: "/manufacturing-quality/test-workstations/blood-pressure-monitor.webp",
      alt: "Technician testing a digital blood pressure monitor with a pressure simulator",
    },
    review: "Ask about cuff pressure readings and inflation and deflation checks.",
    deviceShape: "h-16 w-16 rounded-2xl",
    displayShape: "h-7 w-9 rounded",
  },
  {
    title: "Thermometer",
    review: "Ask which temperature points and reference device apply to the product.",
    deviceShape: "h-8 w-20 -rotate-12 rounded-full",
    displayShape: "h-3 w-7 rounded-sm",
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
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {workstations.map(({ title, review, deviceShape, displayShape, photo }) => (
          <figure key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[3/2] overflow-hidden border-b border-slate-200 bg-slate-50">
              {photo ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <>
                  <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                    Illustration
                  </span>
                  <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[21%] grid grid-cols-[1fr_auto_1fr] items-end justify-items-center gap-2 border-b-2 border-slate-300 pb-3">
                    <div className="flex h-16 w-full max-w-24 flex-col justify-between rounded-xl border border-slate-300 bg-white p-2 shadow-sm">
                      <div className="grid h-6 w-12 place-items-center rounded bg-cyan-100">
                        <span className="h-1.5 w-7 rounded-full bg-cyan-500" />
                      </div>
                      <div className="flex justify-end gap-1.5">
                        <span className="size-2 rounded-full bg-slate-400" />
                        <span className="size-2 rounded-full bg-slate-300" />
                      </div>
                    </div>
                    <span className="mb-4 w-4 border-t-2 border-dashed border-slate-400 sm:w-6" />
                    <div className={`grid max-w-full place-items-center border border-slate-300 bg-white shadow-sm ${deviceShape}`}>
                      <span className={`bg-cyan-100 ${displayShape}`} />
                    </div>
                  </div>
                </>
              )}
            </div>
            <figcaption className="px-4 py-3 text-sm text-slate-950">
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block leading-5 text-slate-600">{review}</span>
            </figcaption>
          </figure>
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
              Review the Fingertip Pulse Oximeter Manufacturing Process
            </Link>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
              <div>
                <dt className="text-sm text-slate-600">Manufacturing site</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-950">2,000㎡</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Monthly capacity</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-950">300,000 units</dd>
              </div>
            </dl>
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
      </section>

      <ProductionTesting />
      <QualitySystemDocuments />
      <RegulatoryDocuments />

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
