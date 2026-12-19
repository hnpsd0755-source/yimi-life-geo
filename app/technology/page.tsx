import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { handheldPulseOximeterModels } from "@/data/handheldPulseOximeters";
import { getProductInquiryHref } from "@/data/productInquiries";
import { MotionSignal, OpticalPaths, WeakSignal } from "./SignalIllustrations";

export const metadata: Metadata = {
  title:
    "PulseMatrix™ Signal Platform | PI 0.1% Low-Perfusion, Motion Conditions & Diverse Skin Pigmentation",
  description:
    "YimiLife PulseMatrix™ Signal Platform covers PI 0.1% low-perfusion, performance under motion conditions and SpO₂ performance across diverse skin pigmentation for OEM/ODM pulse oximeter projects.",
  alternates: {
    canonical: siteUrl("/technology"),
  },
};

type IconProps = {
  className?: string;
};

const ArrowIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const technologyPillars = [
  {
    id: "low-perfusion",
    title: "PI 0.1% Low-Perfusion",
    intro: "What does PI 0.1% mean for a pulse oximeter?",
    href: "/technology/low-perfusion-spo2",
    Diagram: WeakSignal,
  },
  {
    id: "motion-artifact",
    title: "Motion Conditions",
    intro: "Why does the type of movement matter when choosing a pulse oximeter?",
    href: "/technology/motion-artifact-rejection",
    Diagram: MotionSignal,
  },
  {
    id: "skin-pigmentation",
    title: "SpO₂ Performance Across Diverse Skin Pigmentation",
    intro: "What should you ask about performance across different skin tones?",
    href: "/technology/skin-tone-fairness",
    Diagram: OpticalPaths,
  },
];

const productMapping = [
  {
    family: "Fingertip Pulse Oximeters",
    relevance: "Compare displays, sound and Bluetooth options.",
    image: pulseOximeterImages.YM403,
    href: "/products/fingertip-pulse-oximeter",
  },
  {
    family: "Handheld Pulse Oximeters",
    relevance: "Compare YH01 and YH02 with wired finger probes.",
    image: handheldPulseOximeterModels[0].image,
    href: "/products/handheld-pulse-oximeter",
  },
  {
    family: "YW01 Wrist Pulse Oximeter",
    relevance: "Explore the finger probe, recording and app sync.",
    image: "/products/wearable/yw01-wrist-oximeter-with-probe.webp",
    href: "/products/wearable-monitoring/yw01",
    anchor: "wearable-applications",
  },
];

const workflowSteps = [
  ["Optical design", "Plan the light path between the LEDs and the detector."],
  ["Signal acquisition", "Configure the sensor electronics to capture the pulse signal."],
  ["Signal processing", "Check waveform quality and filter interference."],
  ["Design verification", "Evaluate the selected configuration under defined conditions."],
  ["Production testing", "Calibrate and verify devices on the production line."],
];

const faqs = [
  {
    q: "Do all models support the same signal processing?",
    a: "Capabilities depend on the sensor, electronics and firmware. Share your preferred model and use conditions so our engineers can review the configuration.",
  },
  {
    q: "Does the PI 0.1% target apply to my model?",
    a: "The perfusion index (PI) target and test conditions depend on the model and configuration. Ask us to confirm the applicable range and available verification records for your device.",
  },
  {
    q: "What evidence can I review for my target market?",
    a: "Send us the model, target market and the conditions you need to evaluate, such as motion or skin pigmentation. We’ll confirm which model-specific records are available. Production calibration alone does not establish clinical performance.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "PulseMatrix™ Signal Platform",
    url: siteUrl("/technology"),
    image: siteUrl("/homepage/pulseMatrix-s.jpg"),
    description:
      "YimiLife PulseMatrix™ Signal Platform covers PI 0.1% low-perfusion, performance under motion conditions and SpO₂ performance across diverse skin pigmentation for OEM/ODM pulse oximeter workflows.",
    publisher: {
      "@type": "Organization",
      name: "YimiLife",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Technology",
        item: siteUrl("/technology"),
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Three Core Technologies",
    itemListElement: technologyPillars.map((pillar, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "WebPage",
        url: siteUrl(pillar.href),
        name: pillar.title,
        description: pillar.intro,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  },
];

export default function TechnologyPage() {
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-gradient-to-br from-slate-950 via-[#092438] to-[#073e4b] text-white">
        <div className="site-container grid items-center gap-6 py-8 md:grid-cols-[0.95fr_1.05fr] md:gap-8 md:py-12 lg:gap-14 lg:py-14">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.15em] text-brand-200 uppercase">
              <span className="h-0.5 w-8 bg-brand-500" aria-hidden="true" />
              YimiLife Engineering
            </p>
            <h1 className="mt-4 text-4xl leading-[1.06] font-semibold tracking-tight lg:text-5xl xl:text-6xl">
              PulseMatrix™ <span className="block">Signal Platform</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-200 lg:text-lg">
              YimiLife combines optical design and signal processing to capture and interpret the pulse signals used in SpO₂ measurement.
            </p>
            <a href="#product-applications" className="text-link-inverse mt-3 gap-2">
              View Product Applications <ArrowIcon className="size-4 rotate-90" />
            </a>
          </div>
          <Image
            src="/homepage/pulseMatrix-s.jpg"
            alt="PulseMatrix™ concept diagram showing signal interference, processing and a pulse waveform."
            width={900}
            height={453}
            preload
            sizes="(min-width: 1280px) 610px, (min-width: 768px) 49vw, (min-width: 600px) 550px, 90vw"
            className="mx-auto h-auto w-full max-w-[550px] md:max-w-none"
            style={{ clipPath: "polygon(1.6% 5%, 2.6% 3%, 97% 15.3%, 97.7% 16%, 97.7% 85%, 97% 86%, 2.6% 97%, 1.6% 95%)" }}
          />
        </div>
      </section>

      <section className="site-container py-9 lg:py-12" aria-labelledby="technologies">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="technologies" className="text-3xl font-semibold tracking-tight sm:text-4xl">Three Core Technologies</h2>
          <p className="text-sm text-copy">Diagrams illustrate concepts only. They do not show test results.</p>
        </div>
        <div className="site-card-grid mt-5 md:grid-cols-3">
          {technologyPillars.map(({ id, title, intro, href, Diagram }) => (
            <Link
              key={id}
              id={id}
              href={href}
              aria-labelledby={`${id}-title`}
              className="group flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <Diagram />
              <div className="flex flex-1 flex-col p-4 pb-3 lg:p-5 lg:pb-4">
                <h3 id={`${id}-title`} className="text-lg leading-tight font-semibold tracking-tight text-balance group-hover:text-brand-800 lg:text-xl">{title}</h3>
                <p className="mt-2 mb-2 text-sm leading-6 text-copy">{intro}</p>
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-700 group-hover:underline group-hover:underline-offset-4">
                  Explore Technology <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="product-applications" aria-labelledby="products-heading" className="scroll-mt-20 border-y border-line bg-canvas">
        <div className="site-container py-9 lg:py-12">
          <h2 id="products-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Product Applications</h2>
          <p className="mt-2 leading-7 text-copy">Explore the device formats below. Signal processing and verification vary by model and configuration.</p>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {productMapping.map((row) => (
              <CompactLinkCard
                key={row.family}
                id={row.anchor}
                href={row.href}
                title={row.family}
                description={row.relevance}
                image={{ src: row.image, alt: "" }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="site-container py-9 lg:py-12" aria-labelledby="engineering">
        <h2 id="engineering" className="text-3xl font-semibold tracking-tight sm:text-4xl">Engineering &amp; Verification</h2>
        <ol className="mt-6 grid md:grid-cols-5">
          {workflowSteps.map(([step, description], index) => (
            <li key={step} className="group relative flex gap-4 pb-5 last:pb-0 md:block md:pr-4 md:pb-0">
              <span className="absolute top-9 bottom-0 left-[17px] border-l border-brand-300 group-last:hidden md:inset-x-0 md:top-[17px] md:bottom-auto md:border-t md:border-l-0" aria-hidden="true" />
              <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-full bg-brand-700 text-sm font-semibold text-white">0{index + 1}</span>
              <div className="md:mt-3">
                <h3 className="font-semibold">{step}</h3>
                <p className="mt-1 text-sm leading-5 text-copy">{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link href="/manufacturing-quality#production-calibration" className="text-link mt-4 gap-2">
          See Production Testing &amp; Calibration <ArrowIcon />
        </Link>
      </section>

      <section className="site-container pb-10 lg:pb-14" aria-labelledby="technical-faq">
        <div className="grid gap-5 border-t border-line pt-9 lg:grid-cols-[1fr_2fr] lg:pt-12">
          <h2 id="technical-faq" className="text-3xl font-semibold tracking-tight sm:text-4xl">Technical FAQs</h2>
          <div className="divide-y divide-line rounded-xl border border-line">
            {faqs.map(({ q, a }) => (
              <details key={q} className="px-4 sm:px-5">
                <summary className="cursor-pointer py-4 font-semibold text-brand-800">{q}</summary>
                <p className="pb-4 text-sm leading-6 text-copy">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container pb-10 lg:pb-14" aria-labelledby="technical-inquiry">
        <div className="rounded-2xl bg-brand-700 p-6 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2 id="technical-inquiry" className="text-2xl font-semibold tracking-tight sm:text-3xl">Technical Inquiry</h2>
            <p className="mt-2 max-w-xl leading-7 text-brand-50">Tell us which pulse oximeter you’re evaluating, where it will be used and what signal conditions you need to test.</p>
          </div>
          <Link href={getProductInquiryHref("pulse-oximeter")} className="button-primary-inverse mt-5 shrink-0 gap-2 lg:mt-0">
            Discuss Your Project <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
