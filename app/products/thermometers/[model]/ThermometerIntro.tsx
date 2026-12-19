"use client";

import { useState, type ComponentProps } from "react";
import { ProductDetailIntro } from "@/components/products/ProductTemplates";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { getProductInquiryHref } from "@/data/productInquiries";

type IntroProps = Omit<ComponentProps<typeof ProductDetailIntro>, "gallery" | "quote" | "sample" | "documents">
  & Pick<ComponentProps<typeof ModelPhotoGallery>, "photos" | "fullSize">;

export function ThermometerIntro({ photos, fullSize, ...intro }: IntroProps) {
  const [index, setIndex] = useState(0);
  const [color, setColor] = useState<string>();
  const product = "wearable-temperature-patch";

  function onSelect(next: number) {
    setIndex(next);
    const photo = photos[next];
    if (photo.group === "Colors") setColor(photo.label);
  }

  return (
    <ProductDetailIntro
      {...intro}
      gallery={<>
        <ModelPhotoGallery model={intro.model} photos={photos} fullSize={fullSize} selection={{ index, onSelect }} />
        {color && <p className="mt-3 text-sm text-copy" role="status">Preferred color for quotes and samples: <strong>{color}</strong></p>}
      </>}
      quote={getProductInquiryHref(product, intro.model, "quote", color)}
      sample={getProductInquiryHref(product, intro.model, "sample", color)}
      documents={{ href: getProductInquiryHref(product, intro.model, "documents"), kind: "request" }}
    />
  );
}
