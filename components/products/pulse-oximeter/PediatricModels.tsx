"use client";

import { useSearchParams } from "next/navigation";
import { useState, type ComponentProps } from "react";
import { pediatricPulseOximeterDesigns } from "@/data/pulseOximeterImages";
import { getPulseOximeterDetailHref, getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";
import { ProductDetailIntro, ProductModelGrid } from "../ProductTemplates";
import { ModelPhotoGallery } from "./ModelPhotoGallery";

const models = ["YM601", "YM603"] as const;

export function PediatricModelGrid() {
  const [selections, setSelections] = useState({ YM601: 0, YM603: 0 });

  return (
    <ProductModelGrid models={models.map((model) => {
      const photos = pediatricPulseOximeterDesigns[model];
      const index = selections[model];
      const design = photos[index].label;
      const href = getPulseOximeterDetailHref(model) + "?appearance=" + encodeURIComponent(design);
      return {
        model,
        description: model === "YM601" ? "Panda and frog designs." : "Elephant, bear and solid color designs.",
        media: (
          <ModelPhotoGallery
            model={model} photos={photos} compact detailHref={href}
            selection={{ index, onSelect: (value) => setSelections((current) => ({ ...current, [model]: value })) }}
          />
        ),
        href,
        quote: getPulseOximeterInquiryHref(model, "quote", design),
      };
    })} />
  );
}

type IntroProps = Omit<ComponentProps<typeof ProductDetailIntro>, "gallery" | "quote" | "sample"> & {
  photos: readonly { src: string; label: string; design?: string }[];
};

export function PediatricDetailIntro({ photos, ...intro }: IntroProps) {
  const appearance = useSearchParams().get("appearance");
  const [selection, setSelection] = useState<{ appearance: string | null; index: number }>();
  const index = selection?.appearance === appearance
    ? selection.index
    : Math.max(0, photos.findIndex(({ label }) => label === appearance));
  const photo = photos[index];
  const design = photo.design ?? photo.label;

  return (
    <ProductDetailIntro
      {...intro}
      gallery={
        <>
          <ModelPhotoGallery
            model={intro.model}
            photos={photos.map((item) => item.design ? item : { ...item, group: "Designs" as const })}
            selection={{ index, onSelect: (value) => setSelection({ appearance, index: value }) }}
          />
          <p className="mt-3 text-sm text-copy" role="status">Selected design: <strong>{design}</strong></p>
        </>
      }
      quote={getPulseOximeterInquiryHref(intro.model, "quote", design)}
      sample={getPulseOximeterInquiryHref(intro.model, "sample", design)}
      documents={intro.model === "YM603" ? {
        href: getPulseOximeterInquiryHref(intro.model, "quality-documents", design),
        kind: "request",
      } : undefined}
    />
  );
}
