import { publisherIdentity } from "@/data/organizationSchema";
import type { ReactNode } from "react";
import Link from "next/link";
import { siteUrl } from "@/data/siteUrl";

export type TopicContent = {
  path: string;
  title: string;
  description: string;
  intro: string;
  diagram: ReactNode;
  caption: string;
  focus: { title: string; text: string; note: string };
  testMedia?: ReactNode;
  relatedTopics: { label: string; href: string }[];
  inquiry: { label: string; href: string };
};

function topicSchema({ path, title, description, intro }: TopicContent) {
  const url = siteUrl(path);
  const publisher = { "@id": siteUrl("/#organization") };
  return {
    "@context": "https://schema.org",
    "@graph": [
      publisherIdentity,
      {
        "@type": "TechArticle", "@id": url + "#article", url, headline: title, description,
        abstract: intro, articleSection: "PulseMatrix™ Signal Platform",
        isPartOf: { "@id": siteUrl("/technology#webpage") },
        author: publisher, publisher, mainEntityOfPage: { "@id": url + "#webpage" },
      },
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name: title, description,
        isPartOf: { "@id": siteUrl("/technology#webpage") }, publisher,
        mainEntity: { "@id": url + "#article" },
        breadcrumb: { "@id": url + "#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Technology", item: siteUrl("/technology") },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
}

function TestMediaPlaceholder() {
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-4 text-center">
      <svg aria-hidden="true" className="size-9 text-brand-700" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <rect x="3" y="6" width="26" height="20" rx="3" />
        <circle cx="11" cy="13" r="2.25" />
        <path d="m4 23 6-5 4 3 7-8 8 8" />
      </svg>
      <p className="font-semibold text-brand-800">Test photo or video</p>
      <p className="text-sm text-copy">Placeholder · Local preview only</p>
    </div>
  );
}

export function TechnologyTopic({ topic }: { topic: TopicContent }) {
  const { focus, inquiry } = topic;
  const preview = process.env.NODE_ENV === "development" || process.env.PREVIEW_TEST_MEDIA === "1";
  const media = topic.testMedia ?? (preview ? <TestMediaPlaceholder /> : null);
  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(topicSchema(topic)).replace(/</g, "\\u003c") }} />

      <section className="bg-gradient-to-br from-slate-950 via-[#092438] to-[#073e4b] text-white">
        <div className="site-container grid items-center gap-6 pt-5 pb-8 md:grid-cols-2 md:gap-8 md:py-10 lg:gap-14 lg:py-14">
          <div>
            <Link href="/technology" className="text-link-inverse gap-2">
              <span aria-hidden="true">←</span> PulseMatrix™ Signal Platform
            </Link>
            <h1 className="mt-3 text-[clamp(1.875rem,9.3vw,2.25rem)] leading-[1.08] font-semibold tracking-tight text-balance lg:text-5xl xl:text-6xl">
              {topic.title.replaceAll("-", "‑")}
            </h1>
            <p className="mt-4 max-w-lg leading-7 text-slate-200 lg:text-lg">{topic.intro}</p>
            <a href="#verification" className="text-link-inverse mt-4 gap-2">
              What to Check <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure className="mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-2xl">{topic.diagram}</div>
            <figcaption className="mt-3 text-sm leading-5 text-slate-200">{topic.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section id="verification" aria-labelledby="focus-title" className="site-container scroll-mt-20 py-9 lg:py-12">
        <div className={media ? "grid items-center gap-6 md:grid-cols-2 lg:gap-14" : "max-w-3xl"}>
          <div>
            <h2 id="focus-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{focus.title}</h2>
            <p className="mt-4 leading-7 text-copy">{focus.text}</p>
            <p className="mt-3 leading-7 text-copy">{focus.note}</p>
            <Link href={inquiry.href} className="button-primary mt-5 gap-2">
              {inquiry.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {media}
        </div>
      </section>

      <nav id="related-products" aria-label="Explore PulseMatrix and pulse oximeters" className="scroll-mt-20 border-y border-line bg-canvas">
        <div className="site-container flex flex-wrap items-center gap-x-7 py-5">
          <Link className="text-link gap-2" href="/products/pulse-oximeter">
            Pulse Oximeters <span aria-hidden="true">→</span>
          </Link>
          {topic.relatedTopics.map(({ href, label }) => (
            <Link key={href} href={href} className="text-link gap-2">
              {label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
