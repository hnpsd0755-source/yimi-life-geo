import Image from "next/image";

export const ym202CaseHref = "/case-studies/private-label-pulse-oximeter-ym202";
export const ym202ComparisonImage = "/oem-odm/ym202-private-label-comparison.webp";
export const ym202KitImage = "/oem-odm/ym202-private-label-kit.webp";

const initialUnits = 8000;
const repeats = 3;
const repeatUnits = 10000;
const initial = initialUnits.toLocaleString("en-US");
const perRepeat = repeatUnits.toLocaleString("en-US");
const total = (initialUnits + repeats * repeatUnits).toLocaleString("en-US");

export const ym202OrderSummary =
  `The first order was for ${initial} units. The buyer placed ${repeats} repeat orders of ${perRepeat} units each, for a total of ${total} units.`;

export const brandingNote = "AI-edited images show “YOUR BRAND” in place of the buyer’s logo.";

export function Ym202Comparison() {
  return (
    <figure>
      <Image
        src={ym202ComparisonImage}
        alt="Standard YM202 with a white front panel on the left and a custom black panel with a white logo on the right"
        width={1774}
        height={887}
        sizes="(max-width: 767px) 90vw, (max-width: 1279px) 55vw, 678px"
        className="h-auto w-full rounded-lg"
      />
      <figcaption className="mt-2 grid grid-cols-2 text-center text-sm font-semibold text-ink">
        <span>Standard YM202</span>
        <span>Private-label YM202</span>
      </figcaption>
    </figure>
  );
}

export function Ym202Kit() {
  return (
    <figure>
      <Image
        src={ym202KitImage}
        alt="YM202 retail kit with an orange box, Spanish user manual, black carrying case and lanyard"
        width={1448}
        height={1086}
        sizes="(max-width: 767px) 90vw, (max-width: 1279px) 40vw, 452px"
        className="h-auto w-full rounded-lg"
      />
      <figcaption className="mt-2 text-center text-sm font-semibold text-ink">Complete retail kit</figcaption>
    </figure>
  );
}

export function Ym202Orders() {
  return (
    <dl className="grid w-full grid-cols-3 divide-x divide-brand-200 text-center text-brand-800">
      {[
        ["Initial order", initial],
        ["Repeat orders", repeats + " × " + perRepeat],
        ["Total units ordered", total],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-1 px-1">
          <dt className="text-xs leading-4 text-copy sm:text-sm">{label}</dt>
          <dd className="text-base font-semibold tracking-tight tabular-nums sm:text-2xl lg:text-3xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
