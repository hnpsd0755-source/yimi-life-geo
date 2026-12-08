import Image from "next/image";
import Link from "next/link";

import { PulseOximeterSelector } from "@/components/products/pulse-oximeter/PulseOximeterSelector";
import { handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { getBuyingGuideHref, pulseOximeterGuideSlugs } from "@/data/pulseOximeterBuyingGuides";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { fingertipDimensions, fingertipTechnicalSpecifications } from "./_data/fingertip-specifications";

const pulseOximeterProductTypes = [
  {
    title: "Fingertip Pulse Oximeters",
    href: "#pulse-oximeter-models",
    image: pulseOximeterImages.YM403,
    alt: "YM403 fingertip pulse oximeter",
  },
  {
    title: "Handheld Pulse Oximeters",
    href: "/products/handheld-pulse-oximeter",
    image: handheldPulseOximeterModels[0].image,
    alt: "YH01 handheld pulse oximeter with its external finger sensor",
  },
  {
    title: "Wearable Pulse Oximeters",
    href: "/products/wearable-monitoring#wearable-pulse-oximeters",
    image: "/products/wearable/yw01-silicone-sensor.webp",
    alt: "YW01 wrist pulse oximeter with its silicone finger sensor",
  },
];

const optionalBluetoothModels = pulseOximeterModels.filter(({ bluetooth }) => bluetooth === "Optional");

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
          <h1 className="text-4xl font-semibold tracking-tight text-balance text-slate-950 md:text-6xl">
            Private-Label Fingertip Pulse Oximeters
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Choose a fingertip pulse oximeter for your brand. Share your target market and estimated first order for a model recommendation and quote.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary">
              Request a Private-Label Quote
            </Link>
            <Link href="#pulse-oximeter-models" className="button-secondary">
              Compare Models
            </Link>
          </div>
        </div>

        <nav aria-label="Pulse oximeter product types" className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3 sm:p-4">
          {pulseOximeterProductTypes.map(({ title, href, image, alt }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:flex-col sm:items-stretch sm:p-2.5"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-slate-50 sm:aspect-[4/3] sm:h-auto sm:w-full">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1280px) 160px, (min-width: 1024px) 15vw, (min-width: 640px) 27vw, 80px"
                  className="object-contain p-1.5 mix-blend-multiply"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 px-1 text-sm font-semibold leading-5 text-slate-900 group-hover:text-brand-800 sm:items-start sm:pb-1">
                <span>{title}</span>
                <ArrowIcon className="h-4 w-4 shrink-0 text-brand-700 sm:mt-0.5" />
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function BuyerResourcesSection() {
  const linkClass = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950";
  return (
    <div className="site-section-compact site-container grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section id="bluetooth-pulse-oximeters" aria-labelledby="bluetooth-models-title" className="scroll-mt-28 rounded-xl border border-line bg-white p-5 sm:p-6">
        <h2 id="bluetooth-models-title" className="text-2xl font-semibold tracking-tight text-ink">
          Fingertip Models With Optional Bluetooth
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-copy">
          Compare models with optional Bluetooth Low Energy (BLE). Select a model to review its display and other features, and include BLE in your quote request if you need it.
        </p>
        <ul role="list" className="mt-3 flex flex-wrap gap-2">
          {optionalBluetoothModels.map(({ model }) => (
            <li key={model}>
              <Link href={getPulseOximeterDetailHref(model)} className="inline-flex min-h-11 items-center rounded-lg border border-line px-3 text-sm font-semibold text-brand-800 hover:border-brand-500">
                {model}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="sourcing-guides-title" className="rounded-xl border border-line bg-canvas p-5 sm:p-6">
        <h2 id="sourcing-guides-title" className="text-2xl font-semibold tracking-tight text-ink">Buying Guides</h2>
        <ul role="list" className="mt-3 divide-y divide-line">
          <li><Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.fda)} className={linkClass}>Verify FDA 510(k) Clearance for a Model</Link></li>
          <li><Link href={getBuyingGuideHref(pulseOximeterGuideSlugs.manufacturing)} className={linkClass}>Review the Pulse Oximeter Manufacturing Process</Link></li>
        </ul>
      </section>
    </div>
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
          Get a Private-Label Pulse Oximeter Quote
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Tell us your target market and estimated order quantity. We can quote your selected model or recommend suitable options.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary-inverse">
            Request a Private-Label Quote
          </Link>
          <Link href={getPulseOximeterInquiryHref(undefined, "sample")} className="button-secondary-inverse">
            Request a Sample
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
          <Link href={expandedProjectWorkflowHref} scroll={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-200 underline underline-offset-4 hover:text-white">
            Review the OEM Customization Process
          </Link>
        </div>
      </div>
    </section>
  );
}

function OtherPulseOximeterFormats() {
  return (
    <section className="site-section-compact site-container" aria-labelledby="more-oximeter-title">
      <h2 id="more-oximeter-title" className="text-2xl font-semibold tracking-tight text-ink">Handheld &amp; Wearable Pulse Oximeters</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link id="handheld-section" href="/products/handheld-pulse-oximeter" className="block scroll-mt-28 rounded-xl border border-line p-4 hover:border-brand-500 sm:p-5">
          <span className="block font-semibold text-brand-800">Handheld Pulse Oximeters</span>
          <span className="mt-1 block text-sm text-copy">Compare YH01 and YH02</span>
        </Link>
        <Link href="/products/wearable-monitoring#wearable-pulse-oximeters" className="block rounded-xl border border-line p-4 hover:border-brand-500 sm:p-5">
          <span className="block font-semibold text-brand-800">Wearable Pulse Oximeters</span>
          <span className="mt-1 block text-sm text-copy">Compare YW01 and YS01</span>
        </Link>
      </div>
    </section>
  );
}

export default function PulseOximeterProductPage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <PulseOximeterSelector specifications={<FingertipSpecifications />} />
      <BuyerResourcesSection />
      <OtherPulseOximeterFormats />
      <TechnologyPreviewSection />
      <FinalCtaSection />
    </main>
  );
}
