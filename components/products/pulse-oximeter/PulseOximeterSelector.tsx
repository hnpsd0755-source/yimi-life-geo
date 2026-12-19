"use client";

import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/cards/ProductCard";
import { useMemo, useRef, useState } from "react";

import {
  fingertipAppearanceOptions,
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
import { AppearanceHighlights } from "./AppearanceHighlights";

type SelectorFilters = {
  appearanceSeries: string;
  displayType: string;
  bluetooth: "" | "No" | "Optional";
  sound: "" | "No" | "Yes";
  targetUser: "Adult" | "Child";
};

const defaultFilters: SelectorFilters = {
  appearanceSeries: "",
  displayType: "",
  bluetooth: "",
  sound: "",
  targetUser: "Adult",
};
const previewLimit = 3;
const featureKeys = ["displayType", "bluetooth", "sound"] as const;
type FeatureKey = (typeof featureKeys)[number];

function matchesFilters(model: PulseOximeterModel, filters: SelectorFilters) {
  const displayMatches = !filters.displayType || model.displayType === filters.displayType ||
    (model.displayType === "OLED/TFT" && ["OLED", "TFT"].includes(filters.displayType));
  const soundMatches = !filters.sound || model.sound === filters.sound ||
    (filters.sound === "Yes" && model.sound === "Optional");

  return model.targetUser === filters.targetUser &&
    (!filters.appearanceSeries || model.appearanceSeries === filters.appearanceSeries) &&
    displayMatches && soundMatches &&
    (!filters.bluetooth || model.bluetooth === filters.bluetooth);
}

function hasMatches(filters: SelectorFilters) {
  return pulseOximeterModels.some((model) => matchesFilters(model, filters));
}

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
  isAvailable,
  onSelect,
}: {
  label: string;
  options: readonly { label: string; value: Value; icon?: keyof typeof optionPaths }[];
  selected: Value | "";
  isAvailable?: (value: Value) => boolean;
  onSelect: (value: Value) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(({ label, value, icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === selected}
          disabled={isAvailable && !isAvailable(value)}
          onClick={() => onSelect(value)}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-400 ${optionStyle(value === selected)}`}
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
    <ProductCard
      title={model.model}
      heading="h4"
      compact
      image={image ? { src: image, alt: `${model.model} fingertip pulse oximeter`, sizes: "72px" } : undefined}
      media={image ? undefined : <span className="grid aspect-square place-items-center rounded-lg bg-canvas px-1 text-center text-xs text-copy">Photo pending</span>}
      description={
        <>
          <p>{model.displaySize ?? model.displayType}</p>
          <p>{model.bluetooth === "Optional" ? "BLE optional" : "No BLE"} · {getSoundLabel(model.sound)}</p>
        </>
      }
      href={getPulseOximeterDetailHref(model.model)}
      linkLabel="View Details"
      linkAriaLabel={`View details for ${model.model}`}
      inquiry={{ href: getPulseOximeterInquiryHref(model.model, "quote"), label: "Request a Quote", ariaLabel: `Request a Quote for ${model.model}` }}
    />
  );
}

export function PulseOximeterSelector() {
  const [filters, setFilters] = useState(defaultFilters);
  const [expanded, setExpanded] = useState(false);
  const [notice, setNotice] = useState("");
  const resultsTitle = useRef<HTMLHeadingElement>(null);
  const filtersTitle = useRef<HTMLHeadingElement>(null);

  const rankedModels = useMemo(() => {
    const ranking = new Map(
      getPulseOximeterSelectorRecommendations(toSelectorInput(filters))
        .map(({ model }, index) => [model, index]),
    );

    return [...pulseOximeterModels].sort((a, b) => (ranking.get(a.model) ?? ranking.size) - (ranking.get(b.model) ?? ranking.size));
  }, [filters]);
  const matchingModels = rankedModels.filter((model) => matchesFilters(model, filters));
  const canExpand = !filters.appearanceSeries && matchingModels.length > previewLimit;
  const visibleModels = canExpand && !expanded ? matchingModels.slice(0, previewLimit) : matchingModels;

  function showResults(showAll: boolean) {
    setExpanded(showAll && canExpand);
    // The results move below the filters when the full grid opens.
    requestAnimationFrame(() => {
      resultsTitle.current?.focus({ preventScroll: true });
      resultsTitle.current?.scrollIntoView({ block: "start" });
    });
  }

  function applyFilters(next: SelectorFilters, message = "") {
    setFilters(next);
    setExpanded(false);
    setNotice(message);
  }

  function selectGroup(targetUser: SelectorFilters["targetUser"], appearanceSeries: string) {
    let next = { ...defaultFilters, targetUser, appearanceSeries };
    const removed: string[] = [];
    const labels = {
      displayType: filters.displayType,
      bluetooth: filters.bluetooth === "Optional" ? "BLE" : "No BLE",
      sound: filters.sound === "Yes" ? "Sound" : "No sound",
    };
    for (const key of featureKeys) {
      if (!filters[key]) continue;
      const candidate = { ...next, [key]: filters[key] };
      if (hasMatches(candidate)) next = candidate;
      else removed.push(labels[key]);
    }
    applyFilters(next, removed.length ? `Cleared incompatible filters: ${removed.join(", ")}.` : "");
  }

  function selectAppearance(series: string) {
    const model = pulseOximeterModels.find((item) => item.appearanceSeries === series);
    if (model) selectGroup(model.targetUser, filters.appearanceSeries === series ? "" : series);
  }

  function featureOptions<Key extends FeatureKey>(key: Key) {
    return {
      selected: filters[key],
      isAvailable: (value: SelectorFilters[Key]) => hasMatches({ ...filters, [key]: value }),
      onSelect: (value: SelectorFilters[Key]) =>
        applyFilters({ ...filters, [key]: filters[key] === value ? "" : value }),
    };
  }

  return (
    <section id="pulse-oximeter-models" aria-labelledby="pulse-oximeter-models-title" className="scroll-mt-28 bg-white pt-6 pb-8 sm:pb-12">
      <div id="fingertip-portfolio" className="site-container scroll-mt-28">
        <div id="all-fingertip-models" className="flex scroll-mt-28 flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 ref={filtersTitle} tabIndex={-1} id="pulse-oximeter-models-title" className="scroll-mt-28 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              Model Finder
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-copy">
              Filter by user, appearance, display and features.
            </p>
          </div>
          <Link href={getPulseOximeterInquiryHref(undefined, "quote")} className="button-primary">
            Request a Private-Label Quote
          </Link>
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 text-sm font-semibold text-brand-800">
          <Link href="/products/pediatric-pulse-oximeter" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Compare Pediatric Models
          </Link>
          <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => applyFilters(defaultFilters)}>
            Reset filters
          </button>
        </div>
        <div className={`mt-2 grid grid-cols-1 items-start ${expanded ? "gap-6" : "gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]"}`}>
          <div className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold text-slate-950">Intended user</legend>
              <FilterOptions label="Intended user" options={[
                { value: "Adult", label: "Adult", icon: "adult" },
                { value: "Child", label: "Child", icon: "child" },
              ]} selected={filters.targetUser} onSelect={(targetUser) => {
                if (targetUser !== filters.targetUser) selectGroup(targetUser, "");
              }} />
            </fieldset>

            <fieldset className="min-w-0 border-t border-slate-100 pt-3">
              <legend className="sr-only">Appearance</legend>
              <p className="mb-2 text-sm font-semibold text-slate-950">Appearance</p>
              <div className={`grid grid-cols-3 gap-2 sm:grid-cols-4 ${expanded ? "lg:grid-cols-7" : "xl:grid-cols-7"}`}>
                {fingertipAppearanceOptions.map(({ label, value, model }) => (
                  <button
                    key={value}
                    type="button"
                    aria-label={value}
                    aria-pressed={filters.appearanceSeries === value}
                    onClick={() => selectAppearance(value)}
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

            <button
              type="button"
              aria-controls="matching-fingertip-models"
              onClick={() => showResults(true)}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg bg-brand-50 px-3 text-sm font-semibold text-brand-800 hover:bg-brand-100 lg:hidden"
            >
              View {matchingModels.length} matching {matchingModels.length === 1 ? "model" : "models"}
              <span aria-hidden="true" className="text-lg">↓</span>
            </button>

            <AppearanceHighlights series={filters.appearanceSeries} live />

            <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-100 pt-3">
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold text-slate-950">Display</legend>
                <FilterOptions label="Display" options={[
                  { label: "LED", value: "LED", icon: "display" },
                  { label: "OLED", value: "OLED", icon: "display" },
                  { label: "TFT", value: "TFT", icon: "display" },
                ]} {...featureOptions("displayType")} />
              </fieldset>

              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold text-slate-950">Options</legend>
                <div className="flex flex-wrap gap-2">
                  <FilterOptions label="Bluetooth" options={[
                    { label: "BLE", value: "Optional", icon: "bluetooth" },
                    { label: "No BLE", value: "No" },
                  ]} {...featureOptions("bluetooth")} />
                  <FilterOptions label="Sound" options={[
                    { label: "Sound", value: "Yes", icon: "sound" },
                    { label: "No sound", value: "No" },
                  ]} {...featureOptions("sound")} />
                </div>
              </fieldset>
            </div>
            <p role="status" className="text-sm leading-5 text-copy">
              {notice && <span className="block font-medium text-brand-800">{notice}</span>}
              Unavailable options are dimmed. Select a display or feature again to clear it.
            </p>
          </div>

          <aside className="min-w-0" aria-label="Matching models">
            <h3 ref={resultsTitle} tabIndex={-1} className="scroll-mt-28 text-base font-semibold text-slate-950">Matching models</h3>
            <div className="flex min-h-11 items-center justify-between gap-2 text-sm">
              <span role="status" aria-atomic="true" className="text-copy">
                Showing {visibleModels.length} of {matchingModels.length}
              </span>
              {canExpand && (
                <button type="button" className="min-h-11 font-semibold text-brand-800 underline underline-offset-4"
                  aria-expanded={expanded} aria-controls="matching-fingertip-models" onClick={() => showResults(!expanded)}>
                  {expanded ? "Show fewer" : "Show all"}
                </button>
              )}
            </div>
            <div id="matching-fingertip-models" className={expanded
              ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
              : "grid grid-cols-1 gap-2"}>
              {/* Keep each detail link in the initial HTML. Only active results participate in the grid. */}
              {rankedModels.map((model) => (
                <div key={model.model} className={visibleModels.includes(model) ? "contents" : "hidden"}>
                  <RecommendedModelCard model={model} />
                </div>
              ))}
            </div>
            {expanded && (
              <div className="mt-3 flex items-center justify-between gap-3 text-sm font-semibold text-brand-800">
                <button type="button" className="min-h-11 hover:underline" onClick={() => {
                  filtersTitle.current?.focus({ preventScroll: true });
                  filtersTitle.current?.scrollIntoView({ block: "start" });
                }}>
                  <span aria-hidden="true">↑ </span>Back to filters
                </button>
                <button type="button" className="min-h-11 underline underline-offset-4"
                  aria-expanded={expanded} aria-controls="matching-fingertip-models" onClick={() => showResults(false)}>
                  Show fewer
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default PulseOximeterSelector;
