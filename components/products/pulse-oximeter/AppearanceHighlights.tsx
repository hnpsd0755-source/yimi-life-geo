import { ProductHighlights } from "../ProductHighlights";
import { appearanceHighlights, fingertipAppearanceOptions } from "@/data/pulseOximeterModels";

export function AppearanceHighlights({ series, live = false }: { series: string; live?: boolean }) {
  const appearance = fingertipAppearanceOptions.find(({ value }) => value === series);
  if (!appearance) return null;

  return <ProductHighlights label={appearance.label} highlights={appearanceHighlights[appearance.value]} live={live} />;
}
