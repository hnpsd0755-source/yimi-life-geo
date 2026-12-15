import { appearanceHighlights, fingertipAppearanceOptions } from "@/data/pulseOximeterModels";

export function AppearanceHighlights({ series, live = false }: { series: string; live?: boolean }) {
  const appearance = fingertipAppearanceOptions.find(({ value }) => value === series);
  if (!appearance) return null;

  const highlights = appearanceHighlights[appearance.value];
  if (!highlights.length) return null;

  return (
    <div
      role={live ? "status" : undefined}
      className="rounded-lg border border-brand-100 bg-brand-50 px-4 py-3"
    >
      <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-800">
        <span className="rounded bg-ink px-2 py-0.5 font-bold text-white">{appearance.label}</span>
        <span>· Key Highlights</span>
      </p>
      <ul className="mt-2 space-y-1.5 text-sm leading-5 text-slate-700">
        {highlights.map(({ emphasis, text }) => (
          <li key={text} className="flex items-start gap-2">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 size-4 shrink-0 text-brand-700">
              <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{emphasis && <strong className="font-semibold text-brand-800">{emphasis} </strong>}{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
