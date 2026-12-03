import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PulseOximeterSelector } from "@/components/products/pulse-oximeter/PulseOximeterSelector";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getPulseOximeterInquiryHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { fingertipDimensions, fingertipTechnicalSpecifications } from "./_data/fingertip-specifications";

export const metadata: Metadata = {
  title: "Pulse Oximeter OEM/ODM Manufacturer | YimiLife",
  description:
    "Explore YimiLife fingertip pulse oximeter models, configurations and OEM/ODM options for healthcare brands and distributors.",
};

const heroFamilyImages = [
  { model: "YM403", image: pulseOximeterImages.YM403 },
  { model: "YM503", image: pulseOximeterImages.YM503 },
  { model: "YM201", image: pulseOximeterImages.YM201 },
].filter((item) => item.image);

const technologyPoints = [
  {
    title: "PI 0.1% Low-Perfusion",
    href: "/technology/low-perfusion-spo2",
    text: "PulseMatrix™ focuses on acquiring and interpreting weak PPG signals under PI 0.1% low-perfusion conditions.",
  },
  {
    title: "Motion Conditions",
    href: "/technology/motion-artifact-rejection",
    text: "PulseMatrix™ uses waveform quality checks and signal filtering to help interpret PPG signals affected by movement.",
  },
  {
    title: "Diverse Skin Pigmentation",
    href: "/technology/skin-tone-fairness",
    text: "PulseMatrix™ considers differences in red and infrared light absorption in optical design and signal processing for SpO₂ performance across diverse skin pigmentation.",
  },
];

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
      {children}
    </p>
  );
}

function HeroSection() {
  return (
    <section className="bg-white">
      <div className="site-container grid gap-8 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-16">
        <div>
          <SectionLabel>Pulse Oximeters</SectionLabel>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
            Fingertip Pulse Oximeter Manufacturer
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Compare YimiLife models by user group, display and features for
            distribution or private-label projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#pulse-oximeter-models" className="button-primary">
              Find a Model
            </Link>
            <Link href="/manufacturing-quality#manufacturing-operations" className="button-secondary">
              View Manufacturing &amp; Quality
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-sm">
          <div className="grid gap-3 rounded-[1.5rem] bg-white p-4 sm:grid-cols-3">
            {heroFamilyImages.map((item, index) => (
              <div
                key={item.model}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 ${
                  index === 0 ? "sm:col-span-1" : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={`${item.model} fingertip pulse oximeter`}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 180px, 33vw"
                  className="object-contain p-4"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-brand-700 shadow-sm">
                  {item.model}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              `${pulseOximeterModels.length} Configurable Models`,
              "7 Appearance Series",
              "OEM/ODM Product Platforms",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FingertipSpecifications() {
  return (
    <div className="px-4 text-sm sm:px-5">
      <dl>
        {fingertipTechnicalSpecifications.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[2fr_3fr] gap-3 border-b border-slate-100 py-3">
            <dt className="font-semibold text-slate-900">{label}</dt>
            <dd className="break-words text-slate-600">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-4 font-semibold text-slate-950">Dimensions by Style (L × W × H)</h3>
      <dl>
        {fingertipDimensions.map(([series, dimensions]) => (
          <div key={series[0]} className="grid grid-cols-[2fr_3fr] gap-3 border-b border-slate-100 py-3 last:border-0">
            <dt className="font-semibold text-slate-900">{series.join(", ")}</dt>
            <dd className="text-slate-600">Approx. {dimensions}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TechnologyPreviewSection() {
  return (
    <section className="site-section-compact bg-white">
      <div className="site-container">
        <div className="rounded-[2rem] border border-brand-100 bg-brand-50 p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionLabel>PulseMatrix™ preview</SectionLabel>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                PulseMatrix™ Signal Platform
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-700">
                YimiLife&apos;s PulseMatrix™ engineering approach focuses on
                low-perfusion signal acquisition, motion-condition performance
                and SpO₂ measurement considerations across diverse skin
                pigmentation.
              </p>
              <Link href="/technology" className="button-primary mt-6">
                Explore Technology
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-1">
              {technologyPoints.map((point) => (
                <article
                  key={point.title}
                  className="rounded-2xl border border-brand-100 bg-white p-5"
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    <Link href={point.href} className="underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600">{point.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {point.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="site-section bg-slate-950">
      <div className="site-container text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Ready to Select Your Pulse Oximeter Platform?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Share your target market, preferred models and any specification or
          sample requirements with YimiLife.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={getPulseOximeterInquiryHref(undefined, "sample")} className="button-primary-inverse">
            Request a Sample
          </Link>
          <Link href={expandedProjectWorkflowHref} scroll={false} className="button-secondary-inverse">
            Review the OEM/ODM Process
          </Link>
        </div>
        <div id="fingertip-ordering" className="mx-auto mt-7 max-w-2xl scroll-mt-28 border-t border-white/15 pt-5">
          <h3 className="text-base font-semibold text-white">
            What are the MOQ and lead times for fingertip pulse oximeters?
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Standard orders start at 500 units. Standard samples take 3 days, and production takes 21 days from receipt of advance payment. We confirm private-label MOQ by model and custom sample timing after artwork is finalized.
          </p>
        </div>
        <div className="mt-1 flex flex-wrap justify-center gap-x-5">
          <Link
            href="/manufacturing-quality#ordering-terms"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-200 underline underline-offset-4 hover:text-white"
          >
            View MOQ &amp; Lead Time
          </Link>
          <Link
            href="/manufacturing-quality#production-calibration"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-200 underline underline-offset-4 hover:text-white"
          >
            Review Production Calibration &amp; Quality
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function PulseOximeterProductPage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <PulseOximeterSelector specifications={<FingertipSpecifications />} />
      <TechnologyPreviewSection />
      <FinalCtaSection />
    </main>
  );
}
