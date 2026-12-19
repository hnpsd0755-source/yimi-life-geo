import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { SpecificationTable } from "@/components/products/ProductSpecifications";
import { nebulizerPowerOptions } from "@/data/nebulizerModels";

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

export function NebulizerBoxContents() {
  return (
    <>
      <p className="mt-2 text-sm leading-6 text-copy sm:text-base">Standard accessories for the YN10 series.</p>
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
    </>
  );
}

export function NebulizerSpecifications() {
  const deviceRows = deviceSpecifications.map(([label, value]) => ({ key: label, label, values: [value] }));
  const tables = (
    <div>
      <p className="text-sm leading-6 text-copy sm:text-base">These specifications apply across the YN10 series.</p>
      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2 [&_#nebulizer-bench-note]:scroll-mt-28">
        <ProductComparisonTable
          title="Aerosol Performance"
          columns={["Metric", "Adult Mask", "Child Mask"]}
          showCaption
          rows={aerosolPerformance.map(([label, adult, child]) => ({ key: label, label, values: [adult, child] }))}
          note={{
            id: "nebulizer-bench-note",
            text: "Bench tests used an adult breathing pattern, a 2 mL test fill of 0.1% (m/v) albuterol in 0.9% sodium chloride, and conditions of 23 ± 2 °C and 45–75% relative humidity.",
          }}
        />
        <SpecificationTable title="Device Specifications" rows={[
          { key: "power", label: "Power Options", values: [nebulizerPowerOptions.map(({ label }) => label).join(" or ")] },
          ...deviceRows,
        ]} />
      </div>
    </div>
  );

  return (
    <>
      <section aria-labelledby="nebulizer-specifications-title">
        <h3 id="nebulizer-specifications-title" className="mb-2 text-lg font-semibold tracking-tight">Shared Specifications</h3>
        {tables}
      </section>

      <section className="mt-4 border-t border-line pt-4" aria-labelledby="nebulizer-box-title">
        <h3 id="nebulizer-box-title" className="scroll-mt-32 text-lg font-semibold tracking-tight">What’s in the Box</h3>
        <NebulizerBoxContents />
      </section>
    </>
  );
}
