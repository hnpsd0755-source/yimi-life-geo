import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { bloodPressureMonitorModels } from "@/data/bloodPressureMonitorModels";
import { projectWorkflowId } from "@/data/oemWorkflowNavigation";
import { getProductInquiryHref } from "@/data/productInquiries";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { getPulseOximeterInquiryHref, pulseOximeterAppearanceOptions, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { OemModelPicker } from "./OemModelPicker";
import { ProjectWorkflow } from "./ProjectWorkflow";
import { ProjectWorkflowLink } from "./ProjectWorkflowLink";

export const metadata: Metadata = {
  title:
    "Medical Device OEM Manufacturer | YimiLife OEM/ODM",
  description:
    "YimiLife supports medical device OEM/ODM manufacturing for pulse oximeters, blood pressure monitors and selected wearable monitoring projects, including private-label customization, production verification and project support.",
  alternates: {
    canonical: "https://www.yimilife.com/oem-odm",
  },
  openGraph: {
    title:
      "Medical Device OEM Manufacturer | YimiLife OEM/ODM",
    description:
      "Medical device OEM/ODM manufacturing support for pulse oximeters, blood pressure monitors and selected wearable monitoring projects, including private-label customization and production verification.",
    url: "https://www.yimilife.com/oem-odm",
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

function OemDisclosure({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <details id={id} className="group scroll-mt-28 rounded-lg border border-line bg-white">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-2 text-sm font-semibold text-brand-800 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 [&::-webkit-details-marker]:hidden sm:px-5">
        {title}
        <span aria-hidden="true" className="size-2 shrink-0 -translate-y-0.5 rotate-45 border-r border-b border-current group-open:translate-y-0.5 group-open:rotate-225" />
      </summary>
      {children}
    </details>
  );
}

const customerLogos = [
  { file: "02", name: "NuvoMed" },
  { file: "04", name: "Techline" },
  { file: "06", name: "Multi Saúde" },
  { file: "07", name: "Gamma" },
  { file: "07-2", name: "Medifit" },
  { file: "09", name: "RPM PRO" },
  { file: "10", name: "Optimal" },
  { file: "11", name: "EVOCHECK" },
  { file: "14", name: "Nozomi" },
  { file: "15", name: "dretec" },
  { file: "16", name: "MomMed" },
  { file: "19", name: "Dr. Max" },
  { file: "20", name: "St John" },
  { file: "21", name: "Mediblink" },
  { file: "22", name: "PRIZMA" },
];

const customizationGroups = [
  {
    id: "existing-model-oem",
    title: "OEM Customization",
    description: "Options vary by model.",
    options: [
      {
        id: "device-branding",
        title: "Device Branding",
        image: "device-branding-ym503-white.webp",
        imageAlt: "Private-label logo placement shown on a white blood pressure monitor and fingertip pulse oximeter",
        imageWidth: 480,
        text: "Logo and housing colors.",
      },
      {
        id: "packaging",
        title: "Packaging & Print",
        image: "packaging-print-upright.webp",
        imageAlt: "Sample branded pulse oximeter box, folded instructions for use and a sheet of product labels",
        text: "Gift box, IFU and product labels.",
      },
      {
        id: "configuration",
        title: "Feature Options",
        icons: ["feature-sound.webp", "feature-voice.webp", "feature-bluetooth.webp"],
        text: "Sound alerts, voice prompts and Bluetooth.",
      },
    ],
  },
  {
    id: "engineering-projects",
    title: "ODM Customization",
    description: "Feasibility and scope vary by project.",
    options: [
      {
        id: "bluetooth-sdk",
        title: "Software & Connectivity",
        image: "odm-wearable-connectivity.webp",
        imageAlt: "Wrist pulse oximeter and external finger sensor shown beside a mobile app interface illustration",
        text: "UI, firmware, Bluetooth and wearable system integration.",
      },
      {
        id: "tooling",
        title: "Housing & Tooling",
        image: "odm-housing-tooling.webp",
        imageAlt: "Two halves of a device enclosure shown beside a metal tooling insert",
        text: "Enclosure design, part fit and tooling.",
      },
      {
        id: "joint-development",
        title: "Module Integration",
        image: "odm-module-integration.webp",
        imageAlt: "Illustration of a circuit-board module beside a host device display",
        text: "SpO₂ or blood pressure modules for oxygen concentrators, ventilators and vital signs monitors.",
      },
    ],
  },
];

const pulseImagesByModel: Partial<Record<string, string>> = pulseOximeterImages;

const oemModelFamilies = [
  {
    label: "Fingertip Pulse Oximeters",
    groups: pulseOximeterAppearanceOptions.map((series) => ({
      label: series,
      models: pulseOximeterModels
        .filter((model) => model.appearanceSeries === series)
        .map(({ model, displayType, displaySize, bluetooth }) => ({
          code: model,
          image: pulseImagesByModel[model],
          configurations: [displaySize ?? displayType, bluetooth === "Optional" ? "Optional Bluetooth" : "No Bluetooth"],
          inquiryHref: getPulseOximeterInquiryHref(model),
        })),
    })),
  },
  {
    label: "Blood Pressure Monitors",
    groups: [{
      label: "Upper-arm models",
      models: bloodPressureMonitorModels.map(({ model, detail, image }) => ({
        code: model,
        image,
        configurations: [detail],
        inquiryHref: getProductInquiryHref("blood-pressure-monitor", model),
      })),
    }],
  },
];

const privateLabelFaq = {
  question: "Can I use my own gift box artwork?",
  answer:
    "Yes. Adapt our gift box template with your logo, model and packaging text, or submit your own design. We approve the artwork for printing before making samples of the gift box, instructions for use and labels.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.yimilife.com/oem-odm#service",
      name: "Medical Device OEM Manufacturer Services",
      provider: {
        "@id": "https://www.yimilife.com/#organization",
      },
      serviceType: "Medical Device OEM/ODM Manufacturing",
      areaServed: "Global",
      description:
        "Medical device OEM/ODM manufacturing support for pulse oximeter, blood pressure monitor and selected wearable monitoring projects, including private-label customization, production verification and structured project support.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.yimilife.com/oem-odm#private-label",
      mainEntity: {
        "@type": "Question",
        name: privateLabelFaq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: privateLabelFaq.answer,
        },
      },
    },
  ],
};

export default function OemOdmPage() {
  return (
    <main className="bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-line py-10 sm:py-12 lg:py-20">
        <div className="site-container grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <div>
            <div className="mb-5 h-1 w-12 rounded-full bg-brand-500" aria-hidden="true" />
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[3.75rem]">
              Medical Device OEM/ODM Manufacturing
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-copy lg:text-lg lg:leading-8">
              Customize an existing pulse oximeter or blood pressure monitor with your logo, device color and packaging. Explore ODM options for projects that need engineering support.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/contact#project-inquiry" className="button-primary gap-2">
                Start Project Inquiry
                <ArrowIcon />
              </Link>
              <ProjectWorkflowLink />
            </div>
          </div>

          <div className="min-w-0">
            <figure>
              <figcaption className="mb-3 text-sm font-semibold text-ink">
                Selected OEM Customers
              </figcaption>
              <ul role="list" className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
                {customerLogos.map(({ file, name }) => (
                  <li key={file} className="flex min-h-16 items-center justify-center bg-white px-2 sm:min-h-20 lg:min-h-26 lg:px-3">
                    <div className="relative h-9 w-full max-w-28 sm:h-11 lg:h-13">
                      <Image
                        src={`/homepage/P2/customer-logos/selected/customer-logo-row-${file}.png`}
                        alt={name}
                        fill
                        sizes="(max-width: 639px) 26vw, (max-width: 1023px) 16vw, 112px"
                        className="object-contain"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </figure>
          </div>
        </div>
      </section>

      <section id="customization-levels" className="site-section-compact scroll-mt-28 border-y border-line bg-canvas" aria-labelledby="customization-title">
        <div className="site-container">
          <h2 id="customization-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            What You Can Customize
          </h2>
          <div className="mt-6 space-y-7 sm:mt-8 sm:space-y-8">
            {customizationGroups.map((group) => (
              <div key={group.id}>
                <h3 id={group.id} className="scroll-mt-28 text-xl font-semibold tracking-tight text-ink">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-copy">{group.description}</p>
                <ul role="list" className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
                  {group.options.map((option) => (
                    <li
                      key={option.id}
                      id={option.id}
                      className="min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-line bg-white"
                    >
                      <div className="flex items-center justify-center px-4 pt-2 md:pt-3">
                        {"icons" in option && option.icons ? (
                          <div className="flex h-24 items-center gap-2 md:h-32 lg:h-36">
                            {option.icons.map((icon) => (
                              <Image
                                key={icon}
                                src={`/oem-odm/customization/${icon}`}
                                alt=""
                                width={120}
                                height={120}
                                unoptimized
                                className="size-10 md:size-11 lg:size-12"
                              />
                            ))}
                          </div>
                        ) : (
                          <Image
                            src={`/oem-odm/customization/${option.image}`}
                            alt={option.imageAlt}
                            width={"imageWidth" in option && option.imageWidth ? option.imageWidth : 384}
                            height={384}
                            unoptimized
                            className="h-24 w-auto object-contain md:h-32 lg:h-36"
                          />
                        )}
                      </div>
                      <div className="mx-4 border-t border-line/70 py-3 md:mx-5 md:py-4">
                        <h4 className="text-base leading-5.5 font-semibold tracking-tight text-ink">{option.title}</h4>
                        <p className="mt-1.5 max-w-[38ch] text-sm leading-5.5 text-pretty text-copy">{option.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                {group.id === "existing-model-oem" && (
                  <div className="mt-3 space-y-2">
                    <OemDisclosure id="product-platforms" title="Find an OEM Model">
                      <OemModelPicker families={oemModelFamilies} />
                    </OemDisclosure>
                    <OemDisclosure id={projectWorkflowId} title="OEM Customization Process">
                      <div className="px-4 pt-2 pb-4 sm:px-5">
                        <ProjectWorkflow />
                        <aside aria-labelledby="pulse-oximeter-example-title" className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-r-xl border-l-2 border-brand-500 bg-canvas px-4 py-3 sm:px-5">
                          <div className="min-w-0 max-w-3xl">
                            <h4 id="pulse-oximeter-example-title" className="text-sm font-semibold text-ink">
                              Private-label pulse oximeter project
                            </h4>
                            <p className="mt-1 text-sm leading-6 text-copy">
                              After sample testing, the buyer requested a spring change and
                              YimiLife confirmed the revised configuration. The buyer then
                              reviewed the project documents and approved production.
                            </p>
                          </div>
                          <Link
                            href="/case-studies#buyer-email-excerpts"
                            className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                          >
                            Read the buyer&apos;s email excerpts
                            <ArrowIcon className="size-4 shrink-0" />
                          </Link>
                        </aside>
                      </div>
                    </OemDisclosure>
                    <OemDisclosure id="private-label" title={privateLabelFaq.question}>
                      <p className="px-4 pb-3 text-sm leading-6 text-copy sm:px-5">{privateLabelFaq.answer}</p>
                    </OemDisclosure>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-100 bg-brand-50" aria-labelledby="project-inquiry-title">
        <div className="site-container flex flex-col items-start gap-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:py-11">
          <div>
            <h2 id="project-inquiry-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Start Your OEM/ODM Project
            </h2>
            <p className="mt-2 text-sm leading-6 text-copy">
              Share your product, target market and estimated first order quantity.
            </p>
          </div>
          <Link href="/contact#project-inquiry" className="button-primary shrink-0 gap-2">
            Start Project Inquiry
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
