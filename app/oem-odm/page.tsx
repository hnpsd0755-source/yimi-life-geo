import { breadcrumbs } from "@/data/breadcrumbs";
import { customTiming, fingertipMinimums, fingertipMOQ, productionTime, sampleTime, shippingNote, smallOrderNote, standardTiming } from "@/data/fingertipOrdering";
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
import { projectWorkflowId } from "@/data/oemWorkflowNavigation";
import { getProductInquiryHref, odmProductFamilies } from "@/data/productInquiries";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { getPulseOximeterInquiryHref, pulseOximeterAppearanceOptions, pulseOximeterModels } from "@/data/pulseOximeterModels";
import { clinicalThermometersCategory, thermometerModels } from "@/data/thermometerModels";
import { OemModelPicker } from "./OemModelPicker";
import { ProjectWorkflow, projectWorkflowSchemaSteps, projectWorkflowTitle } from "./ProjectWorkflow";
import { ProjectWorkflowLink } from "./ProjectWorkflowLink";

const pageTitle = "Medical Device OEM & ODM Services | YimiLife";
const pageDescription =
  "Customize a pulse oximeter in 3D with your logo and colors. Explore ODM design services and see how one brand ordered 38,000 YM202 units.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: siteUrl("/oem-odm"),
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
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
        id: "software-connectivity",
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

function OrderingFigures({ items }: { items: [string, string][] }) {
  return (
    <dl className="space-y-1">
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-wrap items-baseline gap-x-1.5 md:gap-x-3">
          <dt className="md:w-24">{label}</dt>
          <dd className="font-semibold whitespace-nowrap text-ink tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const cooperationComparison = [
  { factor: "Best fit", oem: "Brand an existing model.", odm: "Design a device or integrate a module." },
  { factor: "Options", oem: "Logo, colors, packaging and model-specific features.", odm: "Housing, hardware, firmware and connectivity." },
  { factor: "Products", oem: "Nebulizers, fingertip oximeters, blood pressure monitors and clinical thermometers.", odm: "SpO₂ modules, fingertip oximeters, blood pressure monitors and clinical thermometers." },
  {
    factor: "MOQ",
    oem: <OrderingFigures items={[["Standard", fingertipMOQ.standard], ["Logo", fingertipMOQ.branding], ["Housing color", fingertipMOQ.housing]]} />,
    odm: "Confirmed after reviewing parts and tooling.",
  },
  {
    factor: "Lead time",
    oem: <OrderingFigures items={[["Samples", sampleTime], ["Bulk", productionTime]]} />,
    odm: "Depends on design, tooling and verification.",
  },
];

const purchasingFaq: {
  id: string;
  question: string;
  answer: string;
  links?: { href: string; label: string }[];
}[] = [
  {
    id: "oem-ordering-terms",
    question: "What are the minimum order quantities and lead times for fingertip pulse oximeters?",
    answer: `${fingertipMinimums} ${smallOrderNote}\n\n${standardTiming}\n\n${customTiming} ${shippingNote}`,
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
      "@type": "WebPage",
      "@id": siteUrl("/oem-odm#webpage"),
      url: siteUrl("/oem-odm"),
      name: "Private Labeling & Custom Medical Device Design",
      description: pageDescription,
      isPartOf: { "@id": siteUrl("/#website") },
      publisher: { "@id": siteUrl("/#organization") },
      breadcrumb: breadcrumbs([{ name: "OEM/ODM", href: "/oem-odm" }]),
      mainEntity: { "@id": siteUrl("/oem-odm#service") },
      hasPart: [
        { "@id": siteUrl("/oem-odm#faq") },
        { "@id": siteUrl(`/oem-odm#${projectWorkflowId}`) },
      ],
    },
    {
      "@type": "Service",
      "@id": siteUrl("/oem-odm#service"),
      url: siteUrl("/oem-odm"),
      name: "Medical Device OEM and ODM Manufacturing Services",
      provider: { "@id": siteUrl("/#organization") },
      serviceType: ["Private-label manufacturing", "Custom medical device design"],
      description: "Customize an existing medical device with your brand, colors and packaging, or work with our engineering team on a new design.",
      isRelatedTo: [
        {
          "@type": "Service",
          "@id": siteUrl("/oem-odm#existing-model-oem"),
          url: siteUrl("/oem-odm#existing-model-oem"),
          name: "OEM Customization",
          provider: { "@id": siteUrl("/#organization") },
          category: oemModelFamilies.map(({ label }) => label),
          description: "Private labeling, housing colors, packaging and feature options vary by model.",
          subjectOf: { "@id": siteUrl(ym202CaseHref + "#article") },
        },
        {
          "@type": "Service",
          "@id": siteUrl("/oem-odm#engineering-projects"),
          url: siteUrl("/oem-odm#engineering-projects"),
          name: "ODM Customization",
          provider: { "@id": siteUrl("/#organization") },
          category: odmProductFamilies.map(({ label }) => label),
          description: "Device design, user interfaces and Bluetooth connectivity depend on project requirements. SpO₂ module projects can include custom hardware, software and communication protocols.",
        },
      ],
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
      url: siteUrl(`/oem-odm#${projectWorkflowId}`),
      step: projectWorkflowSchemaSteps,
    },
  ],
};

const studioModels = [
  { name: "Chic", model: "YM403", image: "/oem-odm/studio-ym403.webp", color: "pink and white" },
  { name: "Male", model: "YM503", image: "/oem-odm/studio-ym503.webp", color: "navy" },
];

function StudioPreview() {
  return (
    <section id="customization-studio" aria-labelledby="studio-title" className="scroll-mt-28 border-y border-brand-100 bg-brand-50">
      <div className="site-container grid items-center gap-x-8 gap-y-5 py-9 md:grid-cols-[1fr_1.08fr] md:py-12 lg:gap-x-12">
        <div className="md:col-start-1 md:row-start-1 md:self-end">
          <p className="text-xs font-semibold tracking-widest text-brand-800 uppercase">3D Customization Studio</p>
          <h2 id="studio-title" className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Customize Your Pulse Oximeter in 3D
          </h2>
          <p className="mt-3 max-w-lg text-base leading-7 text-copy">
            Try housing and lens colors, add your logo and rotate the device. Check the estimated MOQ and request a quote for your design.
          </p>
        </div>
        <div className="grid grid-cols-2 items-center md:col-start-2 md:row-span-2 md:row-start-1">
          {studioModels.map(({ name, model, image, color }) => (
            <Image
              key={model}
              src={image}
              width={768}
              height={768}
              sizes="(min-width: 1280px) 306px, (min-width: 768px) 25vw, 44vw"
              alt={`${name} ${model} in ${color} with YOUR BRAND printed on the lens`}
              className="h-auto w-full"
            />
          ))}
        </div>
        <div className="grid gap-3 sm:flex sm:flex-wrap md:col-start-1 md:row-start-2 md:self-start">
          {studioModels.map(({ name, model }) => (
            <a key={model} href={`/3d-studio/preview.html?model=${model}`} className="button-primary gap-2">
              Customize {name} {model} <ArrowIcon />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ym202CaseStudy() {
  return (
    <section id="ym202-case-study" aria-labelledby="ym202-case-title" className="site-container site-section-compact scroll-mt-28">
      <p className="text-xs font-semibold tracking-widest text-brand-800 uppercase">OEM Case Study</p>
      <h2 id="ym202-case-title" className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Private-Label YM202 Fingertip Pulse Oximeter
      </h2>
      <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50 py-4 sm:py-5 [&_dd]:font-bold [&_dl>div:last-child>dd]:text-brand-950">
        <Ym202Orders />
      </div>
      <div className="site-card-grid mt-5 sm:mt-6 md:grid-cols-[3fr_2fr]">
        <Ym202Comparison />
        <Ym202Kit />
      </div>
      <p className="mt-3 text-xs leading-5 text-copy">{brandingNote}</p>
      <div className="mt-5 flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-3xl text-base leading-7 text-copy">
          A South American brand customized the YM202 with a black front panel, a white logo, a Spanish-language manual and retail packaging.
          The buyer placed three repeat orders after the first 8,000 units.
        </p>
        <Link href={ym202CaseHref} className="button-primary shrink-0 gap-2">
          View the Full Case Study <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

function OemProcess() {
  return (
    <section id={projectWorkflowId} aria-labelledby="workflow-title" className="site-section-compact scroll-mt-28 border-y border-line bg-canvas">
      <div className="site-container">
        <h2 id="workflow-title" className="mb-5 text-3xl font-semibold tracking-tight sm:mb-6 sm:text-4xl">{projectWorkflowTitle}</h2>
        <ProjectWorkflow />
        <aside aria-labelledby="pulse-oximeter-example-title" className="mt-6 flex flex-col gap-2 border-l-4 border-brand-500 pl-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div>
            <h3 id="pulse-oximeter-example-title" className="font-semibold">Sample Approval Example — Blue Housing &amp; Spring Revision</h3>
            <p className="mt-1 text-sm leading-6 text-copy">In a separate project, a buyer requested a spring change after testing a blue pulse oximeter and approved production by email.</p>
          </div>
          <Link href="/case-studies#buyer-email-excerpts" className="text-link inline-flex min-h-11 shrink-0 items-center gap-2 underline underline-offset-4">
            Read the Buyer Emails <ArrowIcon />
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default function OemOdmPage() {
  return (
    <main className="bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="py-8 sm:py-10 lg:py-12">
        <div className="site-container grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-4 h-1 w-12 rounded-full bg-brand-500" aria-hidden="true" />
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Private Labeling &amp; Custom Medical Device Design
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-copy lg:text-lg lg:leading-8">
              Customize an existing medical device with your brand, colors and packaging, or work with our engineering team on a new design.
            </p>
            <Link href="/contact#project-inquiry" className="button-primary mt-5 gap-2">
              Start Project Inquiry <ArrowIcon />
            </Link>
            <nav aria-label="Explore OEM services" className="mt-4 grid max-w-md divide-y divide-line border-y border-line text-sm font-semibold text-brand-800">
              <a href="#customization-studio" className="flex min-h-11 items-center justify-between gap-3 hover:text-brand-950">
                Try 3D Customization <ArrowIcon />
              </a>
              <a href="#ym202-case-study" className="flex min-h-11 items-center justify-between gap-3 hover:text-brand-950">
                View the YM202 Case Study <ArrowIcon />
              </a>
              <ProjectWorkflowLink>Explore the OEM Process <ArrowIcon /></ProjectWorkflowLink>
            </nav>
          </div>

          <div className="min-w-0">
            <figure>
              <figcaption className="mb-3 text-sm font-semibold text-ink">
                Selected OEM Customers
              </figcaption>
              <ul role="list" className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
                {customerLogos.map(({ file, name }) => (
                  <li key={file} className="flex min-h-13 items-center justify-center bg-white px-2 sm:min-h-16 lg:min-h-22 lg:px-3">
                    <div className="relative h-8 w-full max-w-28 sm:h-10 lg:h-12">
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

      <section id="customization-levels" className="site-section-compact scroll-mt-28 border-t border-line bg-canvas" aria-labelledby="customization-title">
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
                <ul role="list" className="site-card-grid mt-4 md:grid-cols-3">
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
                  <div className="mt-3">
                    <OemDisclosure id="product-platforms" title="Find an OEM Model">
                      <OemModelPicker families={oemModelFamilies} />
                    </OemDisclosure>
                  </div>
                ) : (
                  <div className="mt-3">
                    <div id="bluetooth-sdk" className="mb-3 scroll-mt-28 rounded-xl border border-line bg-white px-4 py-4 sm:px-5">
                      <h4 className="text-base font-semibold text-ink">Bluetooth Integration with Your App</h4>
                      <p className="mt-1 max-w-4xl text-sm leading-6 text-copy">
                        Our Bluetooth-enabled fingertip pulse oximeters and upper-arm blood pressure monitors can connect to your own app.
                        For wearable devices, we review integration requirements by model.
                      </p>
                      <p className="mt-2 max-w-4xl text-sm leading-6 text-copy">
                        To request a sample for testing, tell us which model you’re considering and which readings your app needs.
                        Our engineers can help you assess compatibility.
                      </p>
                    </div>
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

      <StudioPreview />
      <Ym202CaseStudy />
      <OemProcess />

      <section id="oem-odm-comparison" className="site-section-compact scroll-mt-28 border-b border-line" aria-labelledby="comparison-title">
        <div className="site-container">
          <h2 id="comparison-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            OEM vs. ODM
          </h2>
          <div className="mt-5 overflow-hidden rounded-xl border border-line sm:mt-6">
            <table role="table" aria-labelledby="comparison-title" aria-describedby="comparison-terms" className="block w-full table-fixed wrap-break-word text-left text-sm leading-5 sm:table sm:leading-6">
              <thead role="rowgroup" className="block bg-brand-50 text-brand-950 sm:table-header-group">
                <tr role="row" className="grid grid-cols-2 sm:table-row">
                  <th scope="col" role="columnheader" className="sr-only font-semibold sm:not-sr-only sm:w-1/5 sm:px-5 sm:py-3">Factor</th>
                  <th scope="col" role="columnheader" className="px-2.5 py-2 font-semibold sm:px-5 sm:py-3">
                    OEM <span className="block font-normal">Private label</span>
                  </th>
                  <th scope="col" role="columnheader" className="border-l border-line px-2.5 py-2 font-semibold sm:border-0 sm:px-5 sm:py-3">
                    ODM <span className="block font-normal">Custom engineering</span>
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block sm:table-row-group">
                {cooperationComparison.map(({ factor, oem, odm }) => (
                  <tr key={factor} role="row" className="grid grid-cols-2 border-t border-line align-top sm:table-row sm:even:bg-canvas">
                    <th scope="row" role="rowheader" className="col-span-2 border-b border-line bg-canvas px-2.5 py-1 font-semibold text-ink sm:border-0 sm:bg-transparent sm:px-5 sm:py-3">
                      {factor}
                    </th>
                    <td role="cell" className="px-2.5 py-2 text-copy sm:border-l sm:border-line sm:px-5 sm:py-3">{oem}</td>
                    <td role="cell" className="border-l border-line px-2.5 py-2 text-copy sm:px-5 sm:py-3">{odm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p id="comparison-terms" className="mt-3 text-sm leading-5 text-copy sm:leading-6">
            OEM figures apply to fingertip pulse oximeters. Lead times are for standard orders and exclude shipping. We confirm custom lead times by project.
          </p>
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
                  <p className="text-sm leading-6 whitespace-pre-line text-copy">{answer}</p>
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
              Tell us about your product, target market, customization requirements and estimated order quantity.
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
