import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { spo2Modules, spo2ModulesCategory } from "@/data/spo2Modules";

const canonical = siteUrl("/products/monitoring-modules");
const title = spo2ModulesCategory + " | YimiLife";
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
    <ProductCategoryPage
      title={spo2ModulesCategory}
      description="Choose a module for integrating oxygen saturation and pulse rate data into your device."
      modelsId="spo2-module"
      modelCards={
        <div className="grid gap-4 min-[560px]:grid-cols-2 xl:grid-cols-4">
          {spo2Modules.map((module) => (
            <ProductCard
              key={module.id}
              id={module.id}
              title={<><span className="block text-sm text-brand-800">{module.model}</span>{module.name}</>}
              description={module.useCase}
              heading="h2"
              compact
              media={<div aria-hidden="true" className="grid aspect-square place-items-center rounded-lg border border-dashed border-line bg-canvas px-1 text-center text-xs leading-tight text-copy">Photo pending</div>}
              inquiry={{ href: getProductInquiryHref("monitoring-modules", module.model), label: "Inquire", ariaLabel: "Inquire about " + module.model }}
            />
          ))}
        </div>
      }
      specifications={
        <SpecificationTable title="Module Configurations" rows={[
          { key: "outputs", label: "Measurement outputs", values: ["SpO₂ and pulse rate"] },
          { key: "wireless", label: "Wireless option", values: ["Bluetooth on XM02"] },
          { key: "signal", label: "Signal conditions to evaluate", values: ["Motion and low perfusion on XM03"] },
          { key: "integration", label: "Integration review", values: ["Host interface, optical probe, space and power"] },
        ]} />
      }
      privateLabel={{
        description: "For your branded host device, discuss module integration and any project-specific hardware, software or communication requirements.",
        links: [{ label: "ODM Module Integration", href: "/oem-odm#joint-development" }],
      }}
      documents={{
        description: "Request the module datasheet and available integration documents for your selected model.",
        links: spo2Modules.map(({ model }) => ({
          label: "Request " + model + " documents",
          href: getProductInquiryHref("monitoring-modules", model, "module-documents"),
        })),
      }}
      faq={purchasingFaq}
    />
  );
}
