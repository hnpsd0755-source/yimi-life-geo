"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = {
  "industry-trends": "Industry Trends",
  "buying-guides": "Buying Guides",
  "product-insights": "Product Insights",
} as const;

type Category = keyof typeof categories;

export type PublishedGuideCard = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  containImage: boolean;
};

type InsightTopic = {
  category: Category;
  title: string;
  image: string;
  sectionStart?: boolean;
  containImage?: boolean;
  imageAlt?: string;
  href?: string;
  description?: string;
  related?: { href: string; label: string };
};

const upcomingTopics: readonly InsightTopic[] = [
  {
    category: "buying-guides",
    title: "Pulse Oximeter MOQ, Samples and Lead Times",
    image: "/oem-odm/process-sample-ai-v5.webp",
    related: { href: "/manufacturing-quality#ordering-terms", label: "View Fingertip Ordering Terms" },
  },
  {
    category: "product-insights",
    sectionStart: true,
    title: "How PulseMatrix™ Approaches Low Perfusion, Motion and Skin Pigmentation",
    image: "/homepage/P2/selected/pulsematrix-technology.jpg",
    containImage: true,
    imageAlt: "PulseMatrix optical sensing and signal processing illustration",
    related: { href: "/technology", label: "Explore PulseMatrix™" },
  },
  {
    category: "industry-trends",
    sectionStart: true,
    title: "Choosing Between Connected and Standalone Home Monitors",
    image: "/homepage/P2/selected/home-hero-product-family.jpg",
  },
  {
    category: "buying-guides",
    title: "How to Approve an OEM Pulse Oximeter Sample",
    image: "/oem-odm/process-release-ai-v5.webp",
    related: { href: "/oem-odm?expand=project-workflow#project-workflow", label: "View the OEM Process" },
  },
  {
    category: "product-insights",
    title: "How the YW01 Wrist Pulse Oximeter Works with Its External Finger Sensor",
    image: "/products/wearable/yw01-silicone-sensor.webp",
    containImage: true,
    imageAlt: "YW01 wrist pulse oximeter with its external finger sensor",
    related: { href: "/products/wearable-monitoring/yw01", label: "View YW01 Specifications" },
  },
  {
    category: "industry-trends",
    title: "What the FDA Pulse Oximeter Draft Guidance Means for Buyers",
    image: "/homepage/P2/selected/manufacturing-production-line.jpg",
  },
];

const filters = [["all", "All Topics"], ...Object.entries(categories)] as const;

export function InsightsFeed({ publishedGuides }: { publishedGuides: readonly PublishedGuideCard[] }) {
  const [selected, setSelected] = useState<string>("all");
  const topics: readonly InsightTopic[] = [
    ...publishedGuides.map((guide, index) => ({
      ...guide,
      category: "buying-guides" as const,
      sectionStart: index === 0,
    })),
    ...upcomingTopics,
  ];
  const visibleTopics = selected === "all" ? topics : topics.filter(({ category }) => category === selected);

  return (
    <div className="site-container pb-10 sm:pb-14">
      <div role="group" aria-label="Filter insights by topic" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-line sm:gap-x-8">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === selected}
            aria-controls="insights-topics"
            onClick={() => setSelected(id)}
            className="inline-flex min-h-12 cursor-pointer items-center border-b-2 border-transparent text-sm font-semibold text-copy hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-brand-600 aria-pressed:border-brand-600 aria-pressed:text-brand-800"
          >
            {label}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">{visibleTopics.length} topics shown</p>
      <ul id="insights-topics" role="list" aria-label="Insights topics" className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTopics.map(({ category, containImage, image, imageAlt, sectionStart, title, href, description, related }) => (
          <li key={title} id={sectionStart ? category : undefined} className="min-w-0 scroll-mt-28 border-b border-line pb-5">
            <article>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-canvas">
                <Image
                  alt={imageAlt ?? ""}
                  src={image}
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 48px)"
                  className={containImage ? "object-contain p-3 mix-blend-multiply" : "object-cover"}
                />
              </div>
              <p className="mt-3 text-xs font-semibold tracking-wide text-brand-800">{categories[category]}</p>
              <h2 className="mt-1.5 text-lg leading-snug font-semibold text-pretty sm:text-xl">
                {href ? <Link href={href} className="hover:text-brand-800 hover:underline underline-offset-4">{title}</Link> : title}
              </h2>
              {description && <p className="mt-2 text-sm leading-6 text-copy">{description}</p>}
              {related && (
                <Link href={related.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
                  {related.label}
                </Link>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
