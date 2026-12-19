import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductModelGrid, ProductTrail } from "@/components/products/ProductTemplates";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { getProductInquiryHref } from "@/data/productInquiries";
import { spo2Modules, spo2ModulesCategory } from "@/data/spo2Modules";

const canonical = siteUrl("/products/monitoring-modules");
const title = "SpO₂ Modules for OEM Integration | YimiLife";
const description = "Explore OEM SpO₂ modules for oxygen concentrators, ventilators, vital signs monitors and wearable devices. Compatible probes and engineering support are available.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const integrationLink = { label: "Explore Module Integration", href: "/oem-odm#joint-development" };

const purchasingFaq = [
  {
    question: "What is the minimum order quantity (MOQ) for SpO₂ modules?",
    answer: (
      <div className="space-y-3">
        <p>We support orders at different stages of product development, from initial evaluation to mass production. The same MOQ policy applies to all four standard modules.</p>
        <div className="[&_col:first-child]:w-3/5">
          <SpecificationTable
            title="Minimum order quantities for standard SpO₂ modules"
            columns={["Order Type", "MOQ"]}
            rows={[
              { key: "samples", label: "Evaluation samples", values: ["1 unit"] },
              { key: "pilot", label: "Pilot orders", values: ["20 units"] },
              { key: "volume", label: "Volume orders", values: ["100 units"] },
            ]}
          />
        </div>
        <p>The MOQ for customized modules is confirmed on a project basis.</p>
      </div>
    ),
  },
  {
    question: "Can I order samples for evaluation, and what are the lead times?",
    answer: (
      <div className="space-y-3">
        <p>Yes. Evaluation samples are available with compatible SpO₂ probes, testing software and engineering support.</p>
        <div className="max-sm:[&_col:first-child]:w-1/2 max-sm:[&_th]:px-2 max-sm:[&_td]:px-2">
          <SpecificationTable
            title="SpO₂ module sample and production lead times"
            columns={["Order Type", "Lead Time"]}
            rows={[
              { key: "samples", label: "Standard samples", values: ["3 working days"] },
              { key: "pilot", label: "Pilot orders", values: ["7 working days"] },
              { key: "volume", label: "Standard volume orders", values: ["21 working days"] },
              { key: "custom", label: "Customized modules", values: ["Confirmed on a project basis"] },
            ]}
          />
        </div>
        <p>Lead times exclude shipping. Rush orders are subject to individual confirmation.</p>
      </div>
    ),
  },
  {
    question: "Which devices can your SpO₂ modules be integrated into?",
    answer: (
      <div className="space-y-2">
        <p>Our SpO₂ modules can be evaluated for integration into:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Oxygen concentrators</li>
          <li>Ventilators</li>
          <li>Vital signs monitors</li>
          <li>Wearable devices</li>
        </ul>
        <p>Our engineering team can recommend a suitable module based on your application requirements.</p>
      </div>
    ),
  },
  {
    question: "Do you supply compatible SpO₂ probes?",
    answer: (
      <div className="space-y-2">
        <p>Yes. SpO₂ modules and compatible probes can be purchased <strong>together or separately</strong>.</p>
        <p>We can also evaluate compatibility with your existing probes and discuss custom sensor requirements on a project basis.</p>
      </div>
    ),
  },
  {
    question: "What technical and regulatory documents are available?",
    answer: (
      <div className="space-y-2">
        <p>We provide module datasheets, communication protocols, mechanical drawings and integration guides.</p>
        <p>Additional technical documentation and test reports to support your device registration are available on a project basis. Confidential documents require a <strong>signed NDA</strong>.</p>
      </div>
    ),
  },
  {
    question: "Can the SpO₂ modules be customized for our devices?",
    answer: (
      <div className="space-y-2">
        <p>Yes. We can customize the hardware, firmware and communication protocols to meet your device requirements. Specific customization requests are evaluated on a project basis.</p>
        <p>Our engineering team provides technical support from sample evaluation through mass production.</p>
        <Link href={integrationLink.href} className="text-link gap-2 underline">
          {integrationLink.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    ),
  },
  {
    question: "Do you offer long-term supply and after-sales support?",
    answer: (
      <div className="space-y-2">
        <p>Yes. We support long-term supply and ongoing technical assistance for OEM projects. Customers are notified in advance of significant product changes or planned discontinuation.</p>
        <p>All SpO₂ modules come with a <strong>12-month warranty</strong> from the date of shipment. Warranty terms for probes are confirmed separately.</p>
      </div>
    ),
  },
];

export default function MonitoringModulesPage() {
  return (
    <ProductCategoryPage
      catalog={{
        section: "modules",
        items: spo2Modules.map(({ title, id }) => ({ name: title, href: canonical + "#" + id })),
      }}
      title="SpO₂ Modules for Medical Devices"
      description="Choose a module for integrating oxygen saturation and pulse rate data into your device."
      breadcrumbs={<ProductTrail current={spo2ModulesCategory} />}
      modelsId="spo2-module"
      modelCards={
        <ProductModelGrid models={spo2Modules.map(({ model, name, useCase, id }) => ({
          id, model, name,
          description: useCase,
          href: getProductInquiryHref("monitoring-modules", model, "module-documents"),
          detailLabel: "Request Documents",
          quote: getProductInquiryHref("monitoring-modules", model, "quote"),
        }))} />
      }
      specifications={
        <SpecificationTable title="Module Configurations" rows={[
          { key: "outputs", label: "Measurement outputs", values: ["SpO₂ and pulse rate"] },
          { key: "wireless", label: "Wireless option", values: ["Bluetooth on XM02"] },
          { key: "signal", label: "Signal conditions to evaluate", values: ["Motion and low perfusion on XM03"] },
          { key: "integration", label: "Integration review", values: ["Host interface, optical probe, space and power"] },
        ]} />
      }
      integration={{
        title: "ODM Integration",
        description: "Tell us how your host device connects to the module. We can adapt the hardware, software and communication protocol to your requirements.",
        links: [integrationLink],
      }}
      faq={purchasingFaq}
    />
  );
}
