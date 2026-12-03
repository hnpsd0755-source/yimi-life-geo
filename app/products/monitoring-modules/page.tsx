import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProcurementFaq } from "@/components/products/ProcurementFaq";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = siteUrl("/products/monitoring-modules");
const title = "SpO₂ & Blood Pressure Modules | YimiLife";
const description = "Discuss SpO₂ or blood pressure module integration for your medical device project, including sensor or cuff setup and host interfaces.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const modules = [
  {
    id: "spo2-module",
    title: "SpO₂ Module",
    measurements: "SpO₂ and pulse rate",
    review: "Optical probe, host connection and output data",
    scope: "Discuss probe options, host connection and the SpO₂ and pulse rate data your device needs.",
  },
  {
    id: "blood-pressure-module",
    title: "Blood Pressure Module",
    measurements: "Blood pressure",
    review: "Cuff requirements, host connection and output data",
    scope: "Discuss cuff requirements, host connection and the blood pressure data your device needs.",
  },
];

const purchasingFaq = [
  { question: "What devices can we discuss module integration for?", answer: "Typical host devices for project review include oxygen concentrators, ventilators and vital signs monitors. Share the host device, required measurements and the intended use." },
  { question: "What information do you need to assess a module interface?", answer: "Share the host connection, space and power constraints, required data outputs and the probe or cuff requirements. Interface specifications and verification scope are confirmed during technical review." },
  { question: "What affects sample timing, MOQ and documentation?", answer: "Module configuration, integration requirements and the destination market determine which samples and documents are relevant. Include the anticipated order quantity and project schedule in your inquiry." },
];

export default function MonitoringModulesPage() {
  return (
    <main className="bg-white text-ink">
      <section className="site-container pt-10 pb-7 lg:pt-16 lg:pb-10">
        <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-500" />
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          SpO₂ &amp; Blood Pressure Modules
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-copy lg:text-lg">Select a measurement module to discuss integration with your device.</p>
      </section>

      <section className="site-container pb-12 lg:pb-16" aria-label="Monitoring module options">
        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {modules.map((module) => (
            <article key={module.id} id={module.id} className="flex scroll-mt-28 flex-col items-start rounded-2xl border border-brand-200 bg-brand-50 p-5 sm:p-7">
              <h2 className="text-2xl font-semibold tracking-tight">{module.title}</h2>
              <p className="mt-2 mb-5 max-w-md text-sm leading-6 text-copy">{module.scope}</p>
              <Link href={getProductInquiryHref("monitoring-modules", module.title)} className="button-primary mt-auto">
                Ask About {module.title}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <ProductComparisonTable
            title="Monitoring module integration comparison"
            columns={["Module", "Measurement data", "Integration review"]}
            rows={modules.map(({ id, title, measurements, review }) => ({
              key: id,
              label: <a href={`#${id}`} className="text-brand-800 underline underline-offset-4">{title}</a>,
              values: [measurements, review],
            }))}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5">
          <Link href="/oem-odm#joint-development" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View ODM Module Integration</Link>
          <Link href="/manufacturing-quality#model-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Document Library</Link>
        </div>
      </section>

      <ProcurementFaq items={purchasingFaq} />
    </main>
  );
}
