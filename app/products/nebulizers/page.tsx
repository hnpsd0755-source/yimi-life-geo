import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/products/ProductPageHero";
import { getProductInquiryHref } from "@/data/productInquiries";
import { NebulizerDesignComparison } from "./NebulizerDesignComparison";

const canonical = siteUrl("/products/nebulizers");
const title = "YN10 Series Compressor Nebulizers | YimiLife";
const description = "Compare two YN10 compressor nebulizer designs, two power options and shared aerosol specifications from YimiLife.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const aerosolPerformance = [
  ["Particle Size (MMAD)", "3.9 µm", "4.1 µm"],
  ["Aerosol Output Rate", "0.08 mL/min", "0.04 mL/min"],
  ["Total Aerosol Output", "0.4 mL", "0.2 mL"],
  ["Respirable Fraction < 5 µm", "62%", "58%"],
];

const deviceSpecifications = [
  ["Recommended Fill Volume", "4–8 mL"],
  ["Residual Liquid Volume", "≤ 1.0 mL"],
  ["Airflow Rate", "≥ 4.0 L/min"],
  ["Operating Noise", "≤ 60 dB"],
  ["Rated Input", "200 VA"],
  ["Operating Mode", "Continuous operation"],
  ["Main Unit Weight", "Approx. 1.3 kg"],
  ["Ingress Protection", "IP21"],
];

const boxContents = [
  { name: "Compressor with power cord", quantity: "1" },
  {
    name: "SJIV-B nebulizer kit",
    quantity: "1 set",
    description: "Air tube, medication cup, adult mask, child mask and mouthpiece.",
  },
  { name: "Air filters", quantity: "5" },
  { name: "User manual", quantity: "1" },
];

export default function NebulizersPage() {
  return (
    <main className="bg-white text-ink">
      <ProductPageHero
        title="YN10 Series Compressor Nebulizers"
        description="Two housing designs, each available in AC 220 V / 50 Hz and AC 120 V / 60 Hz. Both share the same aerosol performance, operating specifications and included accessories."
        image={{ src: "/products/nebulizers/setup.webp", alt: "YN10 compressor nebulizer with an air tube and medication cup" }}
      >
        <Link href={getProductInquiryHref("nebulizers")} className="button-primary">Request a Quote</Link>
        <Link href="#nebulizer-designs" className="button-secondary">Compare Designs</Link>
      </ProductPageHero>

      <NebulizerDesignComparison />

      <section id="nebulizer-specifications" className="site-container site-section-compact scroll-mt-28" aria-labelledby="nebulizer-specifications-title">
        <h2 id="nebulizer-specifications-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Shared Specifications</h2>
        <p className="mt-2 text-sm leading-6 text-copy sm:text-base">These specifications apply to both designs and both power options.</p>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-line">
            <table className="w-full table-fixed text-left text-sm leading-6" aria-describedby="nebulizer-bench-note">
              <caption className="bg-brand-500 px-4 py-3 text-left text-base font-semibold text-slate-950">Aerosol Performance</caption>
              <colgroup>
                <col className="w-[44%]" />
                <col />
                <col />
              </colgroup>
              <thead className="border-b border-line bg-canvas">
                <tr>
                  <th scope="col" className="px-3 py-2 sm:px-4">Metric</th>
                  <th scope="col" className="px-2 py-2 sm:px-4">Adult Mask</th>
                  <th scope="col" className="px-2 py-2 sm:px-4">Child Mask</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {aerosolPerformance.map(([label, adult, child]) => (
                  <tr key={label}>
                    <th scope="row" className="px-3 py-2.5 font-medium sm:px-4">{label}</th>
                    <td className="px-2 py-2.5 text-copy sm:px-4">{adult}</td>
                    <td className="px-2 py-2.5 text-copy sm:px-4">{child}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p id="nebulizer-bench-note" className="border-t border-line bg-canvas px-4 py-3 text-xs leading-5 text-copy">
              Bench tests used an adult breathing pattern, a 2 mL test fill of 0.1% (m/v) albuterol in 0.9% sodium chloride, and conditions of 23 ± 2 °C and 45–75% relative humidity.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-line">
            <table className="w-full table-fixed text-left text-sm leading-6">
              <caption className="bg-brand-500 px-4 py-3 text-left text-base font-semibold text-slate-950">Device Specifications</caption>
              <colgroup>
                <col className="w-[45%]" />
                <col />
              </colgroup>
              <tbody className="divide-y divide-line">
                {deviceSpecifications.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-2.5 font-medium">{label}</th>
                    <td className="px-4 py-2.5 text-copy">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-canvas" aria-labelledby="nebulizer-box-title">
        <div className="site-container site-section-compact">
          <h2 id="nebulizer-box-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">What’s in the Box</h2>
          <p className="mt-2 text-sm leading-6 text-copy sm:text-base">The same standard accessories are included with both designs.</p>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {boxContents.map(({ name, quantity, description }) => (
              <li key={name} className="bg-white p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4 font-semibold">
                  <span>{name}</span>
                  <span className="shrink-0 text-sm text-brand-800">{quantity}</span>
                </div>
                {description && <p className="mt-1.5 text-sm leading-6 text-copy">{description}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
