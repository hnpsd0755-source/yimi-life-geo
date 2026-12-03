import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import { InsightsFeed } from "./InsightsFeed";

export const metadata: Metadata = {
  title: "Insights for Medical Device Buyers | YimiLife",
  description:
    "Industry trends, buying guides and product insights for medical device brands, distributors and OEM/ODM buyers.",
  alternates: { canonical: siteUrl("/resources") },
};

export default function InsightsPage() {
  return (
    <main className="bg-white text-ink">
      <section className="site-container pt-9 pb-5 sm:pt-12 sm:pb-7" aria-labelledby="insights-title">
        <div className="border-l-4 border-brand-500 pl-4 sm:pl-5">
          <h1 id="insights-title" className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            YimiLife Insights
          </h1>
          <p className="mt-2 text-base leading-6 text-copy">For medical device brands and distributors.</p>
        </div>
        <p className="mt-4 text-sm text-copy">Articles in preparation</p>
      </section>
      <InsightsFeed />
    </main>
  );
}
