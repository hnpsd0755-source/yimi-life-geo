"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";

import {
  pulseOximeterModels,
  getPulseOximeterDetailHref,
  getPulseOximeterInquiryHref,
  type PulseOximeterModel,
} from "@/data/pulseOximeterModels";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import {
  getPulseOximeterSelectorRecommendations,
  type PulseOximeterSelectorInput,
} from "@/data/pulseOximeterSelectorRules";
import { PulseOximeterComparison } from "./PulseOximeterComparison";

type SelectorFilters = {
  appearanceSeries: string;
  displayType: string;
  bluetooth: "" | "No" | "Optional";
  sound: "" | "No" | "Yes";
  targetUser: "Adult" | "Child";
};

const appearanceOptions = [
  { label: "Prime", value: "YM01 Prime", model: "YM101" },
  { label: "Neo", value: "YM01 Neo", model: "YM111" },
  { label: "Lite", value: "YM01C Lite", model: "YM202" },
  { label: "Pro", value: "YM02 Pro", model: "YM112" },
  { label: "Chic", value: "YM03 Chic", model: "YM403" },
  { label: "Male", value: "YM04 Male", model: "YM503" },
  { label: "Child design", value: "YM06 Child", model: "YM601" },
] as const;

const optionPaths = {
  adult: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2",
  child: "M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM5 13l7 2 7-2m-7 2v3m0 0-3 3m3-3 3 3",
  display: "M3 5h18v12H3zM8 21h8m-4-4v4",
  bluetooth: "m7 7 10 10-5 4V3l5 4L7 17",
  sound: "M3 9h4l5-4v14l-5-4H3zm13-1a6 6 0 0 1 0 8m2-10a9 9 0 0 1 0 12",
};

function OptionIcon({ name }: { name: keyof typeof optionPaths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d={optionPaths[name]} />
    </svg>
  );
}

function optionStyle(selected: boolean) {
  return selected
    ? "border-brand-600 bg-brand-50 text-brand-800"
    : "border-slate-200 bg-white text-slate-700 hover:border-brand-400";
}

function FilterOptions<Value extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: readonly { label: string; value: Value; icon?: keyof typeof optionPaths }[];
  selected: Value | "";
  onSelect: (value: Value) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(({ label, value, icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition ${optionStyle(value === selected)}`}
        >
          {icon && <OptionIcon name={icon} />}
          {label}
        </button>
      ))}
    </div>
  );
}

function toSelectorInput(filters: SelectorFilters): PulseOximeterSelectorInput {
  const input: PulseOximeterSelectorInput = {
    targetUser: filters.targetUser,
  };

  if (filters.appearanceSeries) {
    input.appearanceSeries = filters.appearanceSeries;
  }

  if (filters.displayType) {
    input.displayType = filters.displayType;
  }

  if (filters.bluetooth) {
    input.bluetooth = filters.bluetooth;
  }

  if (filters.sound) {
    input.sound = filters.sound;
  }

  return input;
}

function getImageForModel(model: PulseOximeterModel) {
  return pulseOximeterImages[
    model.model as keyof typeof pulseOximeterImages
  ];
}

function getSoundLabel(sound: PulseOximeterModel["sound"]) {
  if (sound === "No") {
    return "No Sound";
  }

  return "Sound Option";
}

function RecommendedModelCard({ model }: { model: PulseOximeterModel }) {
  const image = getImageForModel(model);

  return (
    <article className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
      <div className="relative flex aspect-square items-center justify-center rounded-lg bg-slate-50">
        {image ? (
          <Image src={image} alt={`${model.model} fingertip pulse oximeter`} fill sizes="80px" className="object-contain p-1" />
        ) : (
          <span className="px-1 text-center text-xs text-slate-600">Photo pending</span>
        )}
      </div>
      <div className="min-w-0">
        <h4 className="text-sm font-semibold text-slate-950">{model.model}</h4>
        <p className="mt-1 text-xs leading-5 text-slate-600">{model.displaySize ?? model.displayType}</p>
        <p className="text-xs leading-5 text-slate-600">
          {model.bluetooth === "Optional" ? "BLE optional" : "No BLE"} · {getSoundLabel(model.sound)}
        </p>
        <div className="flex flex-wrap gap-x-4">
          <Link
            href={getPulseOximeterDetailHref(model.model)}
            aria-label={`View details for ${model.model}`}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4"
          >
            View Details
          </Link>
          <Link
            href={getPulseOximeterInquiryHref(model.model)}
            aria-label={`Inquire About ${model.model}`}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 underline underline-offset-4"
          >
            Inquire
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PulseOximeterSelector({ specifications }: { specifications: ReactNode }) {
  const specificationDialog = useRef<HTMLDialogElement>(null);
  const [filters, setFilters] = useState<SelectorFilters>({
    appearanceSeries: "",
    displayType: "",
    bluetooth: "",
    sound: "",
    targetUser: "Adult",
  });

  const recommendedModels = useMemo(() => {
    const ranking = new Map(
      getPulseOximeterSelectorRecommendations(toSelectorInput(filters))
        .map(({ model }, index) => [model, index]),
    );

    const matches = pulseOximeterModels.filter((model) => {
      const displayMatches = !filters.displayType || model.displayType === filters.displayType ||
        (model.displayType === "OLED/TFT" && ["OLED", "TFT"].includes(filters.displayType));
      const soundMatches = !filters.sound || model.sound === filters.sound ||
        (filters.sound === "Yes" && model.sound === "Optional");

      return model.targetUser === filters.targetUser &&
        (!filters.appearanceSeries || model.appearanceSeries === filters.appearanceSeries) &&
        displayMatches && soundMatches &&
        (!filters.bluetooth || model.bluetooth === filters.bluetooth);
    }).sort((a, b) => (ranking.get(a.model) ?? ranking.size) - (ranking.get(b.model) ?? ranking.size));

    return filters.appearanceSeries ? matches : matches.slice(0, 3);
  }, [filters]);

  function toggleFilter<Key extends "appearanceSeries" | "displayType" | "bluetooth" | "sound">(
    key: Key,
    value: SelectorFilters[Key],
  ) {
    setFilters((current) => ({ ...current, [key]: current[key] === value ? "" : value }));
  }

  return (
    <section id="pulse-oximeter-models" aria-labelledby="pulse-oximeter-models-title" className="site-section-compact scroll-mt-28 bg-slate-50">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="pulse-oximeter-models-title" className="text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
            Pulse Oximeter Model Finder
          </h2>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="fingertip-specifications"
            onClick={() => specificationDialog.current?.showModal()}
            className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-brand-800 underline underline-offset-4"
          >
            Product Specifications
          </button>
        </div>

        <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold text-slate-950">Intended user</legend>
              <FilterOptions label="Intended user" options={[
                { value: "Adult", label: "Adult", icon: "adult" },
                { value: "Child", label: "Child", icon: "child" },
              ]} selected={filters.targetUser} onSelect={(targetUser) =>
                setFilters((current) => ({
                  ...current,
                  targetUser,
                  appearanceSeries: current.targetUser === targetUser ? current.appearanceSeries : "",
                }))
              } />
            </fieldset>

            <fieldset className="min-w-0 border-t border-slate-100 pt-3">
              <legend className="sr-only">Appearance</legend>
              <p className="mb-2 text-sm font-semibold text-slate-950">Appearance</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-7">
                {appearanceOptions.map(({ label, value, model }) => (
                  <button
                    key={value}
                    type="button"
                    aria-label={value}
                    aria-pressed={filters.appearanceSeries === value}
                    onClick={() => toggleFilter("appearanceSeries", value)}
                    className={`min-w-0 rounded-lg border p-1.5 text-center transition ${optionStyle(filters.appearanceSeries === value)}`}
                  >
                    <span className="relative block aspect-[5/4] rounded bg-white">
                      <Image src={pulseOximeterImages[model]} alt={`${model} fingertip pulse oximeter shown for the ${value} series`} fill sizes="104px" className="object-contain p-1" />
                    </span>
                    <span className="mt-1 block text-xs font-semibold leading-4">{label}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-100 pt-3">
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold text-slate-950">Display</legend>
                <FilterOptions label="Display" options={[
                  { label: "LED", value: "LED", icon: "display" },
                  { label: "OLED", value: "OLED", icon: "display" },
                  { label: "TFT", value: "TFT", icon: "display" },
                ]} selected={filters.displayType} onSelect={(value) => toggleFilter("displayType", value)} />
              </fieldset>

              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold text-slate-950">Options</legend>
                <div className="flex flex-wrap gap-2">
                  <FilterOptions label="Bluetooth" options={[
                    { label: "BLE", value: "Optional", icon: "bluetooth" },
                    { label: "No BLE", value: "No" },
                  ]} selected={filters.bluetooth} onSelect={(value) => toggleFilter("bluetooth", value)} />
                  <FilterOptions label="Sound" options={[
                    { label: "Sound", value: "Yes", icon: "sound" },
                    { label: "No sound", value: "No" },
                  ]} selected={filters.sound} onSelect={(value) => toggleFilter("sound", value)} />
                </div>
              </fieldset>
            </div>
          </div>

          <aside className="min-w-0 space-y-2" aria-label="Matching models">
            <h3 className="text-base font-semibold text-slate-950">Matching models</h3>
            <span className="sr-only" role="status">
              {recommendedModels.length} matching models shown
            </span>
            {recommendedModels.length > 0 ? recommendedModels.map((model) => (
              <RecommendedModelCard key={model.model} model={model} />
            )) : (
              <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                No model matches this combination. Deselect an option to see more models.
              </p>
            )}
          </aside>
        </div>
        <PulseOximeterComparison />
        <details id="all-fingertip-models" className="mt-4 scroll-mt-28 rounded-xl border border-line bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-ink">
            All {pulseOximeterModels.length} Models
          </summary>
          <div className="overflow-x-auto rounded-b-xl border-t border-line focus-visible:outline-2 focus-visible:outline-brand-600" role="region" aria-label="Model comparison" tabIndex={0}>
            <table className="w-full min-w-[19rem] text-left text-xs [&_td]:px-1.5 [&_th]:px-1.5 sm:text-sm sm:[&_td]:px-4 sm:[&_th]:px-4">
              <caption className="sr-only">Fingertip pulse oximeter models and configurations</caption>
              <thead className="border-b border-line bg-brand-50 text-ink">
                <tr>
                  {["Model", "Display", "BLE", "Sound", "User"].map((label) => (
                    <th key={label} scope="col" className="py-2.5 font-semibold">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-copy">
                {pulseOximeterModels.map(({ model, displayType, bluetooth, sound, targetUser }) => (
                  <tr key={model}>
                    <th scope="row" className="font-semibold">
                      <Link href={getPulseOximeterDetailHref(model)} className="inline-flex min-h-11 items-center text-brand-800 underline underline-offset-4">
                        {model}
                      </Link>
                    </th>
                    <td>{displayType}</td>
                    <td>{bluetooth}</td>
                    <td>{sound}</td>
                    <td>{targetUser}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <dialog
          id="fingertip-specifications"
          ref={specificationDialog}
          aria-labelledby="fingertip-specification-title"
          className="m-auto max-h-[80dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white text-slate-950 shadow-xl backdrop:bg-slate-950/50"
        >
          <div className="sticky top-0 flex items-center justify-between gap-4 bg-brand-500 px-4 py-2 sm:px-5">
            <h3 id="fingertip-specification-title" className="text-base font-semibold">
              Fingertip Pulse Oximeter Specifications
            </h3>
            <form method="dialog">
              <button type="submit" className="min-h-11 cursor-pointer rounded-lg px-2 text-sm font-semibold hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-1">
                Close
              </button>
            </form>
          </div>
          {specifications}
        </dialog>
      </div>
    </section>
  );
}

export default PulseOximeterSelector;
