"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type ModelGroup = {
  label: string;
  models: { code: string; image?: string; configurations: string[]; inquiryHref: string }[];
};

type ProductFamily = {
  label: string;
  groups: ModelGroup[];
};

const selectClass = "site-control w-full min-w-0 border border-line bg-white px-3 py-2 text-sm font-normal text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-600";

export function OemModelPicker({ families }: { families: ProductFamily[] }) {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [modelCode, setModelCode] = useState("");
  const family = families[familyIndex];
  const selectedModel = family.groups.flatMap(({ models }) => models).find(({ code }) => code === modelCode);

  return (
    <div className="px-4 pt-2 pb-4 sm:px-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid min-w-0 gap-1 text-sm font-semibold text-ink">
          Product family
          <select
            value={familyIndex}
            onChange={(event) => {
              setFamilyIndex(Number(event.currentTarget.value));
              setModelCode("");
            }}
            className={selectClass}
          >
            {families.map(({ label }, index) => (
              <option key={label} value={index}>{label}</option>
            ))}
          </select>
        </label>

        <label className="grid min-w-0 gap-1 text-sm font-semibold text-ink">
          Model
          <select value={modelCode} onChange={(event) => setModelCode(event.currentTarget.value)} className={selectClass}>
            <option value="">Select a model</option>
            {family.groups.map(({ label, models }) => (
              <optgroup key={label} label={label}>
                {models.map(({ code }) => <option key={code} value={code}>{code}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {selectedModel && (
          <div className="mt-3 grid gap-3 border-t border-line pt-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" key={selectedModel.code}>
            <div className="flex min-w-0 items-center gap-3">
              {selectedModel.image && (
                <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-line bg-white sm:size-24">
                  <Image
                    src={selectedModel.image}
                    alt={`${selectedModel.code} product photo`}
                    fill
                    sizes="(min-width: 640px) 96px, 80px"
                    className="object-contain p-1.5"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-semibold text-ink">{selectedModel.code}</p>
                <ul role="list" className="mt-1 flex flex-wrap gap-1.5">
                  {selectedModel.configurations.map((configuration) => (
                    <li key={configuration} className="rounded-md bg-canvas px-2 py-1 text-xs font-medium text-copy">
                      {configuration}
                    </li>
                  ))}
                </ul>
                {!selectedModel.image && <p className="mt-1.5 text-xs text-copy">Model photo pending confirmation.</p>}
              </div>
            </div>
            <Link href={selectedModel.inquiryHref} className="button-secondary justify-center">
              Ask About {selectedModel.code}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
