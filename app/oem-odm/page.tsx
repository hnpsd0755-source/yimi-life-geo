import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { brandingNote, ym202CaseHref, Ym202Comparison, Ym202Kit, Ym202Orders } from "@/app/case-studies/Ym202Case";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { bloodPressureMonitorModels } from "@/data/bloodPressureMonitorModels";
import { nebulizerModels } from "@/data/nebulizerModels";
import { expandedProjectWorkflowHref, projectWorkflowId } from "@/data/oemWorkflowNavigation";
import { getProductInquiryHref, odmProductFamilies } from "@/data/productInquiries";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { getPulseOximeterInquiryHref, pulseOximeterAppearanceOptions, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { clinicalThermometersCategory, thermometerModels } from "@/data/thermometerModels";
import { OemModelPicker } from "./OemModelPicker";
import { ProjectWorkflow, projectWorkflowSchemaSteps, projectWorkflowTitle } from "./ProjectWorkflow";
import { ProjectWorkflowLink } from "./ProjectWorkflowLink";

export const metadata: Metadata = {
  title:
    "Medical Device OEM Manufacturer | YimiLife OEM/ODM",
  description:
    "YimiLife supports medical device OEM/ODM manufacturing for pulse oximeters, blood pressure monitors and selected wearable monitoring projects, including private-label customization, production verification and project support.",
  alternates: {
    canonical: siteUrl("/oem-odm"),
  },
  openGraph: {
    title:
      "Medical Device OEM Manufacturer | YimiLife OEM/ODM",
    description:
      "Medical device OEM/ODM manufacturing support for pulse oximeters, blood pressure monitors and selected wearable monitoring projects, including private-label customization and production verification.",
    url: siteUrl("/oem-odm"),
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
        text: "SpO₂ modules for oxygen concentrators, ventilators, vital signs monitors and wearable devices.",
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
  {
    label: clinicalThermometersCategory,
    groups: [{
      label: "Wearable temperature patches",
      models: thermometerModels.map(({ model, type, photos }) => ({
        code: model,
        image: photos[0].src,
        configurations: [type],
        inquiryHref: getProductInquiryHref("wearable-temperature-patch", model),
      })),
    }],
  },
  {
    label: "Nebulizers",
    groups: [{
      label: "YN10 compressor nebulizers",
      models: nebulizerModels.map(({ id, design, power }) => ({
        code: id,
        image: design.image.src,
        configurations: [design.label, power.label],
        inquiryHref: getProductInquiryHref("nebulizers", id),
      })),
    }],
  },
];

const cooperationComparison = [
  { factor: "Best fit", oem: "Brands and distributors launching a private-label device.", odm: "Brands and device makers with specific design or integration needs." },
  { factor: "Options", oem: "Logo, housing color, packaging and model-specific sound, voice or Bluetooth options.", odm: "Enclosure, display interface, firmware, Bluetooth or host-device integration." },
  { factor: "Platform", oem: "Fingertip pulse oximeters, blood pressure monitors, clinical thermometers and nebulizers.", odm: "Fingertip pulse oximeters, SpO₂ modules, clinical thermometers and blood pressure monitors." },
  { factor: "MOQ", oem: "500 units for standard fingertip oximeters. Private-label MOQ varies by model.", odm: "Confirmed after reviewing parts, tooling and order requirements." },
  { factor: "Lead time", oem: "Standard fingertip orders: 3 days for samples and 21 days for production after advance payment.", odm: "Scheduled around design, tooling and verification milestones." },
  { factor: "Tooling", oem: "Uses existing molds for standard branding and packaging.", odm: "Engineering and tooling costs depend on the agreed scope." },
  { factor: "Documents", oem: "ISO 13485 quality system and applicable model documents by market.", odm: "Documentation and verification requirements reviewed by project and target market." },
];

const purchasingFaq: {
  id: string;
  question: string;
  answer: string;
  links?: { href: string; label: string }[];
}[] = [
  {
    id: "oem-ordering-terms",
    question: "What are the MOQ and lead times for OEM pulse oximeter orders?",
    answer:
      "For standard fingertip pulse oximeters, the MOQ is 500 units. Standard samples take 3 days. Mass production takes 21 days from receipt of advance payment. We confirm private-label MOQ by model and custom sample timing once artwork is finalized.",
    links: [{ href: "/manufacturing-quality#ordering-terms", label: "View ordering terms" }],
  },
  {
    id: "private-label",
    question: "Can we use our own gift box, IFU and product label artwork?",
    answer:
      "Yes. Update our gift box template with your logo, model and packaging text, or send your own design. We review the gift box, instructions for use (IFU) and product label files for printing, then make samples for your review.",
  },
  {
    id: "oem-regulatory-documents",
    question: "What FDA 510(k) and EU MDR documentation can private-label buyers review?",
    answer:
      "YimiLife operates under SGS-certified ISO 13485:2016 (CN25/00008755). The FDA 510(k) decision letter K240092 lists 24 pulse oximeter models. EU MDR Annex IX certificate FI26/1008021 covers the quality management system for devices listed in its attachment. We review which documents apply to your model, brand and market, and agree on responsibilities for the project.",
    links: [
      { href: "/manufacturing-quality#iso-13485", label: "ISO 13485" },
      { href: "/manufacturing-quality#fda-documentation", label: "FDA 510(k)" },
      { href: "/manufacturing-quality#eu-mdr-documentation", label: "EU MDR" },
    ],
  },
  {
    id: "odm-integration",
    question: "What Bluetooth, firmware and module integration options are available for ODM projects?",
    answer:
      "We review Bluetooth, firmware and display interface requirements against your project. SpO₂ modules can be evaluated for integration into oxygen concentrators, ventilators, vital signs monitors and wearable devices. Host interfaces and deliverables are confirmed during technical review.",
    links: [{ href: "/products/monitoring-modules", label: "View SpO₂ modules" }],
  },
  {
    id: "odm-confidentiality-tooling",
    question: "How are confidentiality and custom tooling handled in an ODM project?",
    answer:
      "Discuss NDA requirements before exchanging confidential project files. If the project needs custom molds or dedicated tooling, address costs, ownership and any exclusivity terms in the project agreement.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": siteUrl("/oem-odm#service"),
      name: "Medical Device OEM Manufacturer Services",
      provider: {
        "@id": siteUrl("/#organization"),
      },
      serviceType: "Medical Device OEM/ODM Manufacturing",
      areaServed: "Global",
      description:
        "Medical device OEM/ODM manufacturing support for pulse oximeter, blood pressure monitor and selected wearable monitoring projects, including private-label customization, production verification and structured project support.",
    },
    {
      "@type": "FAQPage",
      "@id": siteUrl("/oem-odm#faq"),
      mainEntity: purchasingFaq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
    {
      "@type": "HowTo",
      "@id": siteUrl(`/oem-odm#${projectWorkflowId}`),
      name: projectWorkflowTitle,
      url: siteUrl(expandedProjectWorkflowHref),
      step: projectWorkflowSchemaSteps,
    },
  ],
};

function Ym202CaseStudy() {
  return (
    <article id="ym202-case-study" aria-labelledby="ym202-case-title" className="mt-5 scroll-mt-32 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="p-4 sm:p-6 lg:p-8">
        <p className="text-xs font-semibold tracking-widest text-brand-700 uppercase">OEM Case Study</p>
        <h4 id="ym202-case-title" className="mt-2 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
          Private-Label YM202 Fingertip Pulse Oximeter
        </h4>
        <p className="mt-2 text-sm leading-6 text-pretty text-copy sm:text-base">
          See how a South American brand approved a new logo color, Spanish manual and retail packaging for the YM202.
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-[3fr_2fr]">
          <Ym202Comparison />
          <Ym202Kit />
        </div>
        <p className="mt-3 text-xs leading-5 text-copy">{brandingNote}</p>
      </div>
      <div className="flex flex-col items-center gap-5 border-t border-brand-100 bg-brand-50 px-3 py-5 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
        <Ym202Orders />
        <Link href={ym202CaseHref} className="button-primary shrink-0 gap-2">
          View the Full OEM Case Study
          <ArrowIcon className="size-4 shrink-0" />
        </Link>
      </div>
    </article>
  );
}

export default function OemOdmPage() {
  return (
    <main className="bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="border-b border-line py-10 sm:py-12 lg:py-20">
        <div className="site-container grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <div>
            <div className="mb-5 h-1 w-12 rounded-full bg-brand-500" aria-hidden="true" />
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[3.75rem]">
              Medical Device OEM/ODM Manufacturing
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-copy lg:text-lg lg:leading-8">
              Add your logo, housing colors or packaging to an existing model. For a custom design or integration, discuss an ODM project with our team.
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
                    <CapabilityCard
                      key={option.id}
                      id={option.id}
                      title={option.title}
                      description={option.text}
                      media={"icons" in option && option.icons ? {
                        icons: option.icons.map((icon) => `/oem-odm/customization/${icon}`),
                      } : {
                        src: `/oem-odm/customization/${option.image}`,
                        alt: option.imageAlt,
                        width: "imageWidth" in option && option.imageWidth ? option.imageWidth : 384,
                      }}
                    />
                  ))}
                </ul>
                {group.id === "existing-model-oem" ? (
                  <div className="mt-3 space-y-2">
                    <a
                      href="/3d-studio/preview.html"
                      className="group flex min-h-14 items-center justify-between gap-4 rounded-xl border border-brand-200 bg-brand-50 px-5 py-4 text-brand-900 hover:border-brand-500"
                    >
                      <span>
                        <span className="block font-semibold">Customize a Pulse Oximeter in 3D</span>
                        <span className="mt-1 block text-sm leading-6 text-copy">Try colors and preview your logo on Chic YM403 or Male YM503.</span>
                      </span>
                      <ArrowIcon />
                    </a>
                    <OemDisclosure id="product-platforms" title="Find an OEM Model">
                      <OemModelPicker families={oemModelFamilies} />
                    </OemDisclosure>
                    <OemDisclosure id={projectWorkflowId} title={projectWorkflowTitle}>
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
                    <Ym202CaseStudy />
                  </div>
                ) : (
                  <div className="mt-3">
                    <OemDisclosure id="odm-product-platforms" title="Explore ODM Product Platforms">
                      <ul role="list" className="grid gap-2 px-4 pt-2 pb-4 sm:grid-cols-2 sm:px-5">
                        {odmProductFamilies.map(({ product, label, scope }) => (
                          <li key={product}>
                            <CompactLinkCard
                              title={label}
                              description={scope}
                              href={getProductInquiryHref(product, undefined, "odm")}
                              ariaLabel={`Discuss an ODM project for ${label}`}
                            />
                          </li>
                        ))}
                      </ul>
                    </OemDisclosure>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="oem-odm-comparison" className="site-section-compact scroll-mt-28 border-b border-line" aria-labelledby="comparison-title">
        <div className="site-container">
          <h2 id="comparison-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            OEM vs. ODM
          </h2>
          <p className="mt-2 text-sm leading-6 text-copy">Compare private-label manufacturing and custom engineering for your project.</p>
          <div className="mt-5 overflow-hidden rounded-xl border border-line sm:mt-6">
            <table role="table" aria-labelledby="comparison-title" className="block w-full table-fixed wrap-break-word text-left text-sm leading-5 sm:table sm:leading-6">
              <thead role="rowgroup" className="block bg-brand-50 text-brand-950 sm:table-header-group">
                <tr role="row" className="grid grid-cols-2 sm:table-row">
                  <th scope="col" role="columnheader" className="sr-only font-semibold sm:not-sr-only sm:w-1/5 sm:px-5 sm:py-3">Factor</th>
                  <th scope="col" role="columnheader" className="px-3 py-3 font-semibold sm:px-5">
                    OEM <span className="block font-normal">Private label</span>
                  </th>
                  <th scope="col" role="columnheader" className="border-l border-line px-3 py-3 font-semibold sm:border-0 sm:px-5">
                    ODM <span className="block font-normal">Custom engineering</span>
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block sm:table-row-group">
                {cooperationComparison.map(({ factor, oem, odm }) => (
                  <tr key={factor} role="row" className="grid grid-cols-2 border-t border-line align-top sm:table-row sm:even:bg-canvas">
                    <th scope="row" role="rowheader" className="col-span-2 border-b border-line bg-canvas px-3 py-2 font-semibold text-ink sm:border-0 sm:bg-transparent sm:px-5 sm:py-3">
                      {factor}
                    </th>
                    <td role="cell" className="px-3 py-3 text-copy sm:border-l sm:border-line sm:px-5">{oem}</td>
                    <td role="cell" className="border-l border-line px-3 py-3 text-copy sm:px-5">{odm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="faq" className="site-section-compact scroll-mt-28 bg-canvas" aria-labelledby="faq-title">
        <div className="site-container">
          <h2 id="faq-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            OEM/ODM FAQs
          </h2>
          <div className="mt-5 max-w-4xl space-y-2 sm:mt-6">
            {purchasingFaq.map(({ id, question, answer, links }) => (
              <OemDisclosure key={id} id={id} title={question}>
                <div className="px-4 pb-3 sm:px-5">
                  <p className="text-sm leading-6 text-copy">{answer}</p>
                  {links && (
                    <ul className="mt-1 flex flex-wrap gap-x-4">
                      {links.map(({ href, label }) => (
                        <li key={href}>
                          <Link href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950">
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </OemDisclosure>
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
