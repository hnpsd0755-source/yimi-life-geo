"use client";

import Link from "next/link";
import { useState } from "react";
import {
  getPulseOximeterInquiryHref,
  pulseOximeterAppearanceOptions,
  pulseOximeterComparisonFields,
  pulseOximeterModels,
} from "@/data/pulseOximeterModels";

export function PulseOximeterComparison() {
  const [firstCode, setFirstCode] = useState("");
  const [secondCode, setSecondCode] = useState("");
  const first = pulseOximeterModels.find((model) => model.model === firstCode);
  const second = pulseOximeterModels.find((model) => model.model === secondCode);

  return (
    <details className="mt-6 rounded-2xl border border-slate-200 bg-white">
      <summary className="cursor-pointer px-5 py-4 text-base font-semibold text-brand-800 hover:text-brand-700">
        Compare Two Models
      </summary>
      <div className="space-y-4 border-t border-slate-200 p-4 sm:p-5">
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
          <table className="w-full table-fixed border-collapse text-left text-xs leading-5 text-slate-700 sm:text-sm">
            <caption className="sr-only">Fingertip pulse oximeter model comparison</caption>
            <thead className="bg-brand-50 text-slate-950">
              <tr>
                <th scope="col" className="w-[30%] px-2 py-2 sm:px-3">Configuration</th>
                <th scope="col" className="px-2 py-2 sm:px-3">{first.model}</th>
                <th scope="col" className="px-2 py-2 sm:px-3">{second.model}</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Appearance", firstValue: first.appearanceSeries, secondValue: second.appearanceSeries },
                ...pulseOximeterComparisonFields.map(({ label, value }) => ({
                  label, firstValue: value(first), secondValue: value(second),
                })),
              ].map(({ label, firstValue, secondValue }) => {
                const style = firstValue !== secondValue ? "bg-slate-50 font-medium text-slate-950" : "";
                return (
                  <tr key={label} className="border-b border-slate-100">
                    <th scope="row" className="break-words px-2 py-2.5 font-medium sm:px-3">{label}</th>
                    <td className={`break-words px-2 py-2.5 sm:px-3 ${style}`}>{firstValue}</td>
                    <td className={`break-words px-2 py-2.5 sm:px-3 ${style}`}>{secondValue}</td>
                  </tr>
                );
              })}
              <tr>
                <th scope="row" className="px-2 py-2.5 font-medium sm:px-3">Next step</th>
                {[first, second].map((model) => (
                  <td key={model.model} className="px-2 py-2.5 sm:px-3">
                    <Link
                      href={getPulseOximeterInquiryHref(model.model, "sample")}
                      className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4"
                    >
                      Request {model.model} Sample
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        ) : (
          <p className="text-sm text-slate-600">Select two models to compare their published configurations.</p>
        )}
      </div>
    </details>
  );
}
