import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { getProductInquiryHref } from "@/data/productInquiries";
import { spo2Modules, spo2ModulesCategory } from "@/data/spo2Modules";

const canonical = siteUrl("/products/monitoring-modules");
const title = `${spo2ModulesCategory} | YimiLife`;
const description = "Compare YimiLife XM series SpO₂ modules for OEM integration, including standard, Bluetooth, advanced and wearable options.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const purchasingFaq = [
  { question: "What devices can we discuss module integration for?", answer: "Typical projects include oxygen concentrators, ventilators, vital signs monitors and wearable devices. Share the host device, required measurements and intended use." },
  { question: "What information do you need to assess a module interface?", answer: "Share the host connection, available space, power budget, required data outputs and optical sensor requirements. Interface specifications and verification scope are confirmed during technical review." },
  { question: "What affects sample timing, MOQ and documentation?", answer: "Module configuration, integration requirements and the destination market determine which samples and documents are relevant. Include the anticipated order quantity and project schedule in your inquiry." },
];

export default function MonitoringModulesPage() {
  return (
    <main className="bg-white text-ink">
      <section className="site-container pt-10 pb-7 lg:pt-16 lg:pb-10">
        <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-500" />
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {spo2ModulesCategory}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-copy lg:text-lg">Choose a module for integrating oxygen saturation and pulse rate data into your device.</p>
      </section>

      <section id="spo2-module" className="site-container scroll-mt-28 pb-12 lg:pb-16" aria-label="SpO₂ module options">
        <div className="grid gap-3 min-[560px]:grid-cols-2 lg:gap-4 xl:grid-cols-4">
          {spo2Modules.map((module) => (
            <ProductCard
              key={module.id}
              id={module.id}
              title={<><span className="block text-sm text-brand-800">{module.model}</span>{module.name}</>}
              description={module.useCase}
              heading="h2"
              compact
              media={<div aria-hidden="true" className="grid aspect-square place-items-center rounded-lg border border-dashed border-line bg-canvas px-1 text-center text-xs leading-tight text-copy">Photo pending</div>}
              href={getProductInquiryHref("monitoring-modules", module.model, "module-documents")}
              linkLabel="Request Documents"
              linkAriaLabel={`Request Documents for ${module.model}`}
              inquiry={{ href: getProductInquiryHref("monitoring-modules", module.model), label: "Inquire", ariaLabel: `Inquire About ${module.model}` }}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5">
          <Link href="/oem-odm#joint-development" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View ODM Module Integration</Link>
        </div>
      </section>

      <ProcurementFaq items={purchasingFaq} />
    </main>
  );
}
