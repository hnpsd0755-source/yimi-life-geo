"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { SpecificationDisclosure } from "@/components/products/ProductSpecifications";
import {
  getPulseOximeterInquiryHref,
  pulseOximeterAppearanceOptions,
  pulseOximeterComparisonFields,
  pulseOximeterModels,
} from "@/data/pulseOximeterModels";

function sampleLink(model: string) {
  return (
    <Link href={getPulseOximeterInquiryHref(model, "sample")} className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4">
      Request {model} Sample
    </Link>
  );
}

export function PulseOximeterComparison() {
  const [firstCode, setFirstCode] = useState("");
  const [secondCode, setSecondCode] = useState("");
  const first = pulseOximeterModels.find((model) => model.model === firstCode);
  const second = pulseOximeterModels.find((model) => model.model === secondCode);

  return (
    <SpecificationDisclosure title="Compare Two Models">
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "First model", value: firstCode, other: secondCode, set: setFirstCode },
          { label: "Second model", value: secondCode, other: firstCode, set: setSecondCode },
        ].map(({ label, value, other, set }) => (
          <label key={label} className="grid min-w-0 gap-1.5 text-sm font-semibold text-slate-900">
            {label}
            <select
              value={value}
              onChange={(event) => set(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
            >
              <option value="">Select a model</option>
              {pulseOximeterAppearanceOptions.map((series) => (
                <optgroup key={series} label={series}>
                  {pulseOximeterModels.filter((model) => model.appearanceSeries === series).map((model) => (
                    <option key={model.model} value={model.model} disabled={model.model === other}>
                      {model.model}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        ))}
      </div>

      {first && second ? (
        <ProductComparisonTable
          title="Fingertip pulse oximeter model comparison"
          columns={["Configuration", first.model, second.model]}
          rows={[
            ...[
              { label: "Appearance", firstValue: first.appearanceSeries, secondValue: second.appearanceSeries },
              ...pulseOximeterComparisonFields.map(({ label, value }) => ({
                label, firstValue: value(first), secondValue: value(second),
              })),
            ].map(({ label, firstValue, secondValue }) => {
              const className = firstValue !== secondValue ? "font-semibold text-ink" : undefined;
              return {
                key: label,
                label,
                values: [
                  <span key={first.model} className={className}>{firstValue}</span>,
                  <span key={second.model} className={className}>{secondValue}</span>,
                ] as const,
              };
            }),
            { key: "next-step", label: "Next step", values: [sampleLink(first.model), sampleLink(second.model)] },
          ]}
        />
      ) : (
        <p className="text-sm text-copy">Select two models to compare their published configurations.</p>
      )}
    </SpecificationDisclosure>
  );
}
