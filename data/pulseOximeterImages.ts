export const pulseOximeterImageDirectory =
  "/products/Pulse_oxmeter_1203";

export const pediatricPulseOximeterDesigns = {
  YM601: [
    { label: "Panda", src: `${pulseOximeterImageDirectory}/YM601/panda.webp` },
    { label: "Frog", src: `${pulseOximeterImageDirectory}/YM601/frog.webp` },
  ],
  YM603: [
    { label: "Blue elephant", src: `${pulseOximeterImageDirectory}/YM603/elephant.webp` },
    { label: "Lavender", src: `${pulseOximeterImageDirectory}/YM603/lavender.webp` },
    { label: "Pink", src: `${pulseOximeterImageDirectory}/YM603/pink.webp` },
    { label: "Blue bear", src: `${pulseOximeterImageDirectory}/YM603/blue-bear.webp` },
    { label: "Pink bear", src: `${pulseOximeterImageDirectory}/YM603/pink-bear.webp` },
  ],
} as const;

const pediatricDetailPhotos = {
  YM601: [
    ...pediatricPulseOximeterDesigns.YM601,
    { label: "Panda top view", design: "Panda", src: `${pulseOximeterImageDirectory}/YM601/panda-top.webp` },
    { label: "Frog top view", design: "Frog", src: `${pulseOximeterImageDirectory}/YM601/frog-top.webp` },
  ],
  YM603: [
    ...pediatricPulseOximeterDesigns.YM603,
    { label: "Elephant side view", design: "Blue elephant", src: `${pulseOximeterImageDirectory}/YM603/elephant-side.webp` },
  ],
} as const;

export const pulseOximeterImages = {
  YM101: `${pulseOximeterImageDirectory}/YM101/ym101-main-v01.png`,
  YM103: `${pulseOximeterImageDirectory}/YM103/ym103-main-v01.png`,
  YM104: `${pulseOximeterImageDirectory}/YM104/ym104-main-render-v01.png`,
  YM111: `${pulseOximeterImageDirectory}/YM111/ym111(color)-main-v01.png`,
  YM112: `${pulseOximeterImageDirectory}/YM112/ym112-led-red-main-20261013-p1.webp`,
  YM201: `${pulseOximeterImageDirectory}/YM201/ym201-oled-main-20261013-p1.webp`,
  YM202: `${pulseOximeterImageDirectory}/YM202/ym202-main-render-v01.png`,
  YM211: `${pulseOximeterImageDirectory}/YM211/ym211(TFT)-main-v01.png`,
  YM212: `${pulseOximeterImageDirectory}/YM212/ym212-tft-main-20261013-p1.webp`,
  YM301: `${pulseOximeterImageDirectory}/YM301/ym301-main-v01.png`,
  YM401: `${pulseOximeterImageDirectory}/YM401/ym401-main-v01.webp`,
  YM403: `${pulseOximeterImageDirectory}/YM403/ym403-main-v01.png`,
  YM501: `${pulseOximeterImageDirectory}/YM501/ym501-main-v01.png`,
  YM503: `${pulseOximeterImageDirectory}/YM503/ym503-main-v01.webp`,
  YM601: pediatricPulseOximeterDesigns.YM601[0].src,
  YM603: pediatricPulseOximeterDesigns.YM603[0].src,
} as const;

type AlternateView = readonly [view: "Side view" | "Top view", file: string];

const alternateViews: Partial<Record<keyof typeof pulseOximeterImages, readonly AlternateView[]>> = {
  YM101: [["Side view", "YM101/ym101-side-v01.png"], ["Top view", "YM101/ym101-top-v01.png"]],
  YM103: [["Top view", "YM103/ym103-top-v01.png"], ["Side view", "YM103/ym103-side-v01.png"]],
  YM111: [["Side view", "YM111/YM111(color)-side-v01.png"], ["Top view", "YM111/YM111(color)-top-v01.png"]],
  YM201: [["Side view", "YM201/ym201-oled-side-20261013-p1.webp"], ["Top view", "YM201/ym201-oled-top-20261013-p1.webp"]],
  YM211: [["Side view", "YM211/ym211(TFT)-side-v01.png"], ["Top view", "YM211/ym211(TFT)-top-v01.png.png"]],
  YM212: [["Top view", "YM212/ym212-tft-top-20261013-p1.webp"]],
  YM301: [["Side view", "YM301/ym301-side-v01.png"], ["Top view", "YM301/ym301-top-v01.png"]],
  YM401: [["Side view", "YM401/ym401-side-v01.webp"], ["Top view", "YM401/ym401-top-v01.webp"]],
  YM403: [["Side view", "YM403/ym403-side-v01.png"], ["Top view", "YM403/ym403-top-v01.png"]],
  YM501: [["Side view", "YM501/ym501-side-v01.png"], ["Top view", "YM501/ym501-top-v01.png"]],
  YM503: [["Side view", "YM503/ym503-side-v01.webp"], ["Top view", "YM503/ym503-top-v01.webp"]],
};

export function getPulseOximeterModelPhotos(model: string) {
  if (model === "YM601" || model === "YM603") return pediatricDetailPhotos[model];

  const code = model as keyof typeof pulseOximeterImages;
  const main = pulseOximeterImages[code];
  if (!main) return [];

  return [
    { label: "Product view", src: main },
    ...(alternateViews[code] ?? []).map(([label, file]) => ({
      label,
      src: `${pulseOximeterImageDirectory}/${file}`,
    })),
  ];
}
