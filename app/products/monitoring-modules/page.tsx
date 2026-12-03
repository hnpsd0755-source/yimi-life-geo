import type { Metadata } from "next";
import Link from "next/link";
import { getProductInquiryHref } from "@/data/productInquiries";

const canonical = "https://www.yimilife.com/products/monitoring-modules";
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
    scope: "Discuss probe options, host connection and the SpO₂ and pulse rate data your device needs.",
  },
  {
    id: "blood-pressure-module",
    title: "Blood Pressure Module",
    scope: "Discuss cuff requirements, host connection and the blood pressure data your device needs.",
  },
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
      </section>
    </main>
  );
}
