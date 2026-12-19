import { ProductSchema } from "@/components/products/CatalogSchema";
import { ModelRegulatoryLinks } from "@/components/products/ModelRegulatoryLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { brandingNote, ym202CaseHref, Ym202Comparison } from "@/app/case-studies/Ym202Case";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PediatricDetailIntro } from "@/components/products/pulse-oximeter/PediatricModels";

import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { ProductDetailIntro, RelatedProducts } from "@/components/products/ProductTemplates";
import { AppearanceHighlights } from "@/components/products/pulse-oximeter/AppearanceHighlights";
import { ModelPhotoGallery } from "@/components/products/pulse-oximeter/ModelPhotoGallery";
import { SpecificationSection } from "@/components/products/ProductSpecifications";
import { relatedModels } from "@/data/relatedProducts";
import { getPulseOximeterModelPhotos } from "@/data/pulseOximeterImages";
import {
  getPulseOximeterDetailHref,
  getPulseOximeterInquiryHref,
  getPulseOximeterModel,
  pulseOximeterModels,
} from "@/data/pulseOximeterModels";
import { fingertipDimensions, fingertipSpecificationsHref } from "../_data/fingertip-specifications";

type ModelPageProps = { params: Promise<{ model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pulseOximeterModels.map(({ model }) => ({ model: model.toLowerCase() }));
}

const modelMetadata: Partial<Record<string, { title: string; description: string }>> = {
  YM101: {
    title: "YM101 Fingertip Pulse Oximeter – Red LED",
    description: "The YM101 Prime fingertip pulse oximeter features a 1.5-inch red LED display, consistent quality and excellent value for private-label projects.",
  },
  YM103: {
    title: "YM103 Fingertip Pulse Oximeter – White LED",
    description: "The YM103 Prime fingertip pulse oximeter combines a 1.5-inch white LED display with dependable performance and a cost-effective design for healthcare brands.",
  },
  YM201: {
    title: "YM201 Fingertip Pulse Oximeter – OLED or TFT",
    description: "Choose a 0.96-inch OLED or TFT display for the YM201 Prime fingertip pulse oximeter. A dependable, competitively priced option for private-label orders.",
  },
  YM301: {
    title: "YM301 Fingertip Pulse Oximeter – 1.3-inch OLED",
    description: "The YM301 Prime fingertip pulse oximeter features a 1.3-inch OLED display for viewing SpO₂ and pulse rate readings, with consistent quality for OEM projects.",
  },
  YM111: {
    title: "YM111 Fingertip Pulse Oximeter – 1.3-inch LED",
    description: "The YM111 Neo fingertip pulse oximeter pairs a 1.3-inch LED display with a distinctive black front panel, offering dependable performance and value.",
  },
  YM211: {
    title: "YM211 Fingertip Pulse Oximeter – Optional Bluetooth",
    description: "The YM211 Neo fingertip pulse oximeter offers a 0.96-inch OLED or TFT display, a built-in buzzer and optional Bluetooth connectivity for OEM projects.",
  },
  YM104: {
    title: "YM104 Lite Fingertip Pulse Oximeter – LED",
    description: "The YM104 Lite fingertip pulse oximeter features a white front panel and a 1.3-inch LED display, offering consistent quality and excellent value for OEM buyers.",
  },
  YM112: {
    title: "YM112 Pro Fingertip Pulse Oximeter – LED",
    description: "The YM112 Pro fingertip pulse oximeter combines an LED display, clean lines and a finely textured housing for a solid feel and a professional appearance.",
  },
  YM212: {
    title: "YM212 Pro Fingertip Pulse Oximeter – OLED or TFT",
    description: "The YM212 Pro fingertip pulse oximeter features a finely textured housing, an OLED or TFT display, and optional Bluetooth connectivity and voice prompts.",
  },
  YM401: {
    title: "YM401 Chic Fingertip Pulse Oximeter – OLED or TFT",
    description: "The YM401 Chic fingertip pulse oximeter features elegant curves, soft silicone finger cushions and a light-shielding design, with a 0.96-inch OLED or TFT display.",
  },
  YM403: {
    title: "YM403 Chic Fingertip Pulse Oximeter – 1.14-inch TFT",
    description: "The YM403 Chic fingertip pulse oximeter pairs a 1.14-inch TFT display with soft silicone finger cushions. Preview your brand colors and logo in 3D.",
  },
  YM501: {
    title: "YM501 Fingertip Pulse Oximeter – Angular Design",
    description: "The YM501 fingertip pulse oximeter combines bold, angular styling with flexible silicone finger cushions and a light-shielding design for outdoor use.",
  },
  YM503: {
    title: "YM503 Fingertip Pulse Oximeter – 1.14-inch TFT",
    description: "Explore the YM503 fingertip pulse oximeter with a bold angular housing, a 1.14-inch TFT display and adaptive silicone cushions. Customize your branding in 3D.",
  },
  YM202: {
    title: "YM202 Fingertip Pulse Oximeter for Private Label",
    description: "Explore the YM202 fingertip pulse oximeter with a 0.96-inch OLED or TFT display. See a real private-label project with custom branding and packaging.",
  },
  YM601: {
    title: "YM601 Pediatric Fingertip Pulse Oximeter",
    description: "The YM601 pediatric fingertip pulse oximeter features a smaller clip, gentle finger pressure and a 0.96-inch TFT display. Available in panda and frog designs.",
  },
  YM603: {
    title: "YM603 Pediatric Fingertip Pulse Oximeter",
    description: "The YM603 pediatric fingertip pulse oximeter is designed for smaller fingers, with a 0.96-inch TFT display and elephant, bear or solid-color designs.",
  },
};

function modelHeading(model: string, targetUser: string) {
  return `${model} ${targetUser === "Child" ? "Pediatric " : ""}Fingertip Pulse Oximeter`;
}

export async function generateMetadata({ params }: ModelPageProps): Promise<Metadata> {
  const selected = getPulseOximeterModel((await params).model);
  if (!selected) notFound();

  const heading = modelHeading(selected.model, selected.targetUser);
  const copy = modelMetadata[selected.model];
  const title = `${copy?.title ?? heading} | YimiLife`;
  const description = copy?.description ?? `Explore the ${heading}, its display options and model configuration.`;
  const url = getPulseOximeterDetailHref(selected.model);
  const photo = getPulseOximeterModelPhotos(selected.model)[0];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "YimiLife", type: "website", images: photo ? [photo.src] : undefined },
  };
}

export default async function PulseOximeterModelPage({ params }: ModelPageProps) {
  const selected = getPulseOximeterModel((await params).model);
  if (!selected) notFound();

  const { model, appearanceSeries, displaySize, displayType, bluetooth, sound, targetUser, voice } = selected;
  const photos = getPulseOximeterModelPhotos(model);
  const style = appearanceSeries.split(" ").slice(1).join(" ");
  const modelDescriptions: Partial<Record<string, string>> = {
    YM101: `Prime · ${displaySize} display.`,
    YM103: `Prime · ${displaySize} display.`,
    YM104: `Lite · ${displaySize} display. Shown with a white front panel.`,
    YM111: `Neo · ${displaySize} display. Shown with a black front panel.`,
    YM201: `Prime · ${displaySize} display. The photos show the OLED version.`,
    YM301: `Prime · ${displaySize} display.`,
    YM211: `Neo · ${displaySize} display. Buzzer included. Bluetooth optional.`,
    YM112: "The YM112 Pro shows SpO₂ and pulse rate on an LED display.",
    YM212: "The YM212 Pro is available with an OLED or TFT display. Bluetooth and voice prompts are optional.",
    YM403: `The Chic model pairs a ${displaySize} display with soft silicone finger cushions. Bluetooth and voice prompts are optional.`,
  };
  const description = modelDescriptions[model] ?? (targetUser === "Child"
    ? `A pediatric finger clip with a ${displaySize} display and an optional buzzer.`
    : `The ${style} model pairs a ${displaySize ?? displayType} display with ${bluetooth === "Optional" ? "optional Bluetooth connectivity" : "on-device SpO₂ and pulse rate readings"}.`);
  const related = relatedModels(pulseOximeterModels, model);
  const chamberDesign = appearanceSeries === "YM03 Chic" ? "chic" : appearanceSeries === "YM04 Male" ? "male" : null;
  const dimensions = fingertipDimensions.find(([series]) => series.some((name) => name === appearanceSeries))?.[1];
  const configuration = [
    ["Display", displaySize ?? displayType],
    ["Intended user", targetUser],
    ["Bluetooth (BLE)", bluetooth === "Optional" ? "Optional" : "No"],
    ["Buzzer", sound === "Yes" ? "Included" : sound],
    ...(voice === "TBD" ? [] : [["Voice prompts", voice]]),
    ...(dimensions ? [["Dimensions (L × W × H)", `Approx. ${dimensions}`]] : []),
  ];

  const intro = {
    model,
    category: {
      title: "Fingertip", href: "/products/fingertip-pulse-oximeter",
      parent: { title: "Pulse Oximeters", href: "/products/pulse-oximeter" },
    },
    title: modelHeading(model, targetUser),
    description,
    highlights: <>
      <AppearanceHighlights series={appearanceSeries} />
      {chamberDesign && (
        <a href="#finger-chamber" className="text-link mt-1 gap-2">See How the Finger Cushions Fit <span aria-hidden="true">↓</span></a>
      )}
      {(model === "YM101" || model === "YM103") && (
        <Link href={getPulseOximeterDetailHref(model === "YM101" ? "YM103" : "YM101")} className="text-link mt-1 gap-2">
          {model === "YM101" ? "View YM103 with white LED" : "View YM101 with red LED"} <span aria-hidden="true">→</span>
        </Link>
      )}
    </>,
    specificationsHref: fingertipSpecificationsHref,
  };
  const standardIntro = (
    <ProductDetailIntro
      {...intro}
      gallery={<ModelPhotoGallery key={model} model={model} photos={photos} />}
      quote={getPulseOximeterInquiryHref(model, "quote")}
      sample={getPulseOximeterInquiryHref(model, "sample")}
    />
  );
  return (
    <main className="bg-white text-ink">
      <ProductSchema
        section="fingertip" href={getPulseOximeterDetailHref(model)} model={model}
        name={intro.title} description={description} image={photos[0]?.src}
        properties={{ Display: displaySize ?? displayType, "Intended user": targetUser }}
      />
      {targetUser === "Child" ? (
        <Suspense fallback={standardIntro}>
          <PediatricDetailIntro key={model} {...intro} photos={photos} />
        </Suspense>
      ) : standardIntro}
      <SpecificationSection id="model-configuration" titleId="model-configuration-title" title="Model Configuration">
        <div id="specification-title" className="scroll-mt-40">
          <dl id="technical-specifications" className="grid scroll-mt-40 grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
            {configuration.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-sm text-copy">{label}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ModelRegulatoryLinks model={model} />
      </SpecificationSection>
      {chamberDesign && (
        <section id="finger-chamber" aria-labelledby="finger-chamber-title" className="site-section-compact scroll-mt-28 bg-white">
          <div className="site-container grid gap-5 md:grid-cols-2 md:gap-x-10 lg:gap-x-16">
            <div className="md:self-end">
              <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-500" />
              <h2 id="finger-chamber-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Adaptive Silicone Finger Chamber
              </h2>
            </div>
            <figure className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
              <video
                aria-label={`How the ${model} silicone cushions fit around a finger`}
                className="aspect-[3/2] w-full rounded-2xl bg-canvas"
                width={600}
                height={400}
                controls
                playsInline
                muted
                loop
                preload="none"
                poster={`/products/pulse-oximeter/${chamberDesign}-finger-chamber-poster.webp`}
                src={`/products/pulse-oximeter/${chamberDesign}-finger-chamber.mp4`}
              >
                <a href={`/products/pulse-oximeter/${chamberDesign}-finger-chamber.mp4`}>Watch the finger chamber animation</a>
              </video>
              <figcaption className="mt-2 text-sm leading-5 text-muted">
                This {style} series animation shows the cushions in {chamberDesign === "chic" ? "teal" : "blue"} through a transparent housing. Movement and flex are illustrative.
              </figcaption>
            </figure>
            <div className="space-y-3 leading-7 text-copy lg:text-lg lg:leading-8">
              <p>Two hollow silicone cushions cradle the finger from above and below. As the clip closes, the cushions flex to fit the shape of the finger.</p>
              <p>This helps spread the weight of the oximeter over a wider area, easing pressure on the finger.</p>
              {(model === "YM403" || model === "YM503") && (
                <a href={`/3d-studio/preview.html?model=${model}`} className="text-link gap-2 underline underline-offset-4">
                  Customize {model} in 3D <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </div>
        </section>
      )}
      {model === "YM202" && (
        <section id="ym202-case-study" aria-labelledby="ym202-case-title" className="site-container site-section-compact scroll-mt-32">
          <Link
            href={ym202CaseHref}
            aria-labelledby="ym202-case-title ym202-case-action"
            className="group grid items-center gap-5 rounded-2xl border border-line p-4 transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 sm:p-6 md:grid-cols-[2fr_3fr] md:gap-8 lg:gap-12"
          >
            <div className="md:order-last">
              <h2 id="ym202-case-title" className="text-sm font-semibold text-brand-800">YM202 Private-Label Case Study</h2>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-balance lg:text-3xl">
                38,000 units across four orders
              </p>
              <p className="mt-3 text-base leading-7 text-copy">
                A South American brand ordered 8,000 units, then placed three repeat orders of 10,000 each.
                See how the buyer approved the white logo, Spanish manual and retail packaging.
              </p>
              <span id="ym202-case-action" className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-800 underline-offset-4 group-hover:underline">
                View the Full Case Study <span aria-hidden="true">→</span>
              </span>
            </div>
            <div>
              <Ym202Comparison />
              <p className="mt-2 text-xs leading-5 text-copy">{brandingNote}</p>
            </div>
          </Link>
        </section>
      )}
      <RelatedProducts single={related.length === 1}>
        {related.map((item) => (
          <CompactLinkCard
            key={item.model}
            href={getPulseOximeterDetailHref(item.model)}
            title={item.model + " · " + item.appearanceSeries.split(" ").slice(1).join(" ")}
            description={[
              item.displaySize ?? item.displayType,
              item.model === "YM601" && "Panda or frog",
              item.model === "YM603" && "Elephant, bear or solid color",
              item.bluetooth !== bluetooth && (item.bluetooth === "Optional" ? "Optional Bluetooth" : "No Bluetooth"),
              item.bluetooth === bluetooth && item.sound !== sound && (item.sound === "Yes" ? "Buzzer included" : "No buzzer"),
            ].filter(Boolean).join(" · ")}
            image={{ src: getPulseOximeterModelPhotos(item.model)[0].src, alt: "" }}
          />
        ))}
      </RelatedProducts>
    </main>
  );
}
