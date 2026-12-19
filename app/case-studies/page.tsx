import { breadcrumbs } from "@/data/breadcrumbs";
import { siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CompactLinkCard } from "@/components/cards/CompactLinkCard";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { brandingNote, ym202CaseHref, Ym202Comparison, Ym202Orders } from "./Ym202Case";

const pageTitle = "OEM/ODM Case Studies";
const title = "Pulse Oximeter OEM Case Studies | YimiLife";
const pageDescription =
  "Explore real pulse oximeter OEM projects covering custom logos, housing colors, packaging, sample approval and repeat orders.";

export const metadata: Metadata = {
  title,
  description: pageDescription,
  alternates: {
    canonical: siteUrl("/case-studies"),
  },
  openGraph: {
    title,
    description: pageDescription,
    url: siteUrl("/case-studies"),
    siteName: "YimiLife",
    type: "website",
  },
};

type IconProps = {
  className?: string;
};

function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const relatedCapabilities = [
  {
    title: "Blood pressure monitor OEM/ODM",
    href: "/products/blood-pressure-monitor",
  },
  {
    title: "Bluetooth integration with your app",
    href: "/oem-odm#bluetooth-sdk",
  },
  {
    title: "Manufacturing and quality system",
    href: "/manufacturing-quality#quality-system",
  },
];

const projects = [
  { name: "Private-label YM202 pulse oximeter", href: ym202CaseHref },
  { name: "Pulse oximeter with a blue housing and revised spring", href: "/case-studies#private-label-pulse-oximeter" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": siteUrl("/case-studies#webpage"),
  url: siteUrl("/case-studies"),
  name: pageTitle,
  description: pageDescription,
  isPartOf: { "@id": siteUrl("/#website") },
  breadcrumb: breadcrumbs([{ name: pageTitle, href: "/case-studies" }]),
  about: { "@id": siteUrl("/oem-odm#existing-model-oem") },
  mainEntity: {
    "@type": "ItemList",
    "@id": siteUrl("/case-studies#cases"),
    name: pageTitle,
    numberOfItems: projects.length,
    itemListElement: projects.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      url: siteUrl(href),
    })),
  },
  publisher: { "@id": siteUrl("/#organization") },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
        <div className="site-container py-9 sm:py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {pageTitle}
          </h1>
        </div>
      </section>

      <section id="ym202-case-study" className="site-container scroll-mt-28 pt-8 sm:pt-10" aria-labelledby="ym202-case-title">
        <EvidenceCard>
          <div className="group relative grid items-center gap-5 md:grid-cols-2 md:gap-8 lg:gap-12">
            <div>
              <h2 id="ym202-case-title" className="text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
                {projects[0].name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-copy sm:text-base">
                A South American brand chose a black front panel with a white logo. See how the buyer approved the logo, Spanish manual and retail packaging before production.
              </p>
              <div className="mt-5 rounded-lg bg-brand-50 px-1 py-4 sm:px-3 max-[360px]:[&_dd]:text-sm">
                <Ym202Orders />
              </div>
            </div>
            <Ym202Comparison />
            <div className="flex flex-col items-start gap-1 border-t border-line pt-3 md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-6">
              <p className="text-xs leading-5 text-copy">{brandingNote}</p>
              <Link href={ym202CaseHref} className="text-link shrink-0 gap-2 after:absolute after:inset-0 group-hover:underline">
                Read the YM202 case study <ArrowIcon />
              </Link>
            </div>
          </div>
        </EvidenceCard>
      </section>

      <section id="private-label-pulse-oximeter" className="scroll-mt-44 pt-6 pb-10 sm:scroll-mt-48 lg:pb-14" aria-labelledby="private-label-project-title">
        <div className="site-container">
          <EvidenceCard>
            <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:gap-8 lg:gap-12">
              <div>
                <h2 id="private-label-project-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                  {projects[1].name}
                </h2>
                <dl className="mt-4 divide-y divide-line border-y border-line text-sm leading-5">
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2 py-3 sm:grid-cols-[7rem_minmax(0,1fr)]">
                    <dt className="font-semibold text-ink">Customization</dt>
                    <dd className="text-copy">Blue housing and branded packaging</dd>
                  </div>
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2 py-3 sm:grid-cols-[7rem_minmax(0,1fr)]">
                    <dt className="font-semibold text-ink">Sample revision</dt>
                    <dd className="text-copy">Shorter spring from the black reference model</dd>
                  </div>
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2 py-3 sm:grid-cols-[7rem_minmax(0,1fr)]">
                    <dt className="font-semibold text-ink">Result</dt>
                    <dd className="font-medium text-brand-800">Buyer approved mass production in writing</dd>
                  </div>
                </dl>
              </div>
              <EvidenceCard as="figure" media={
                <div className="relative h-40 sm:h-52 lg:h-60">
                  <Image
                    src="/oem-odm/oximeter-reference.webp"
                    alt="Catalog view of the black reference fingertip pulse oximeter"
                    fill
                    sizes="(min-width: 1280px) 490px, (min-width: 640px) 42vw, 88vw"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              }>
                <span className="block text-center text-xs text-copy">Black reference model · Catalog image</span>
              </EvidenceCard>
            </div>
            <section id="buyer-email-excerpts" className="mt-6 scroll-mt-28 border-t border-line pt-5" aria-labelledby="buyer-email-excerpts-title">
              <h3 id="buyer-email-excerpts-title" className="text-lg font-semibold text-ink">Buyer email excerpts</h3>
              <div className="site-card-grid mt-3 sm:grid-cols-2">
                <EvidenceCard>
                  <div>
                    <p className="text-sm font-semibold text-ink">Request to keep the spring configuration</p>
                    <time dateTime="2026-09-30" className="mt-1 block text-xs text-copy">30 September 2026</time>
                  </div>
                  <blockquote className="mt-3 border-l-2 border-brand-500 pl-3 text-sm leading-6 text-ink">
                    <p>
                      &ldquo;And thank you for understanding our needs about the
                      springs, to make mass production with the springs as in
                      the black model.&rdquo;
                    </p>
                  </blockquote>
                </EvidenceCard>
                <EvidenceCard>
                  <div>
                    <p className="text-sm font-semibold text-ink">Written approval to begin production</p>
                    <time dateTime="2026-10-21" className="mt-1 block text-xs text-copy">21 October 2026</time>
                  </div>
                  <blockquote className="mt-3 border-l-2 border-brand-500 pl-3 text-sm leading-6 text-ink">
                    <p>
                      &ldquo;I am happy to tell you that we have checked all the
                      documents and that you can start the mass production!&rdquo;
                    </p>
                  </blockquote>
                </EvidenceCard>
              </div>
            </section>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/contact?product=pulse-oximeter&request=blue-housing-project#project-inquiry" className="button-primary gap-2">
                Discuss a Similar Project
                <ArrowIcon />
              </Link>
              <Link href={expandedProjectWorkflowHref} scroll={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline-offset-4 hover:underline">
                View the OEM/ODM customization process
              </Link>
            </div>
          </EvidenceCard>
        </div>
      </section>

      <section className="site-container pb-10 lg:pb-14" aria-labelledby="related-capabilities-title">
        <h2 id="related-capabilities-title" className="text-xl font-semibold tracking-tight text-slate-950">
          Related OEM/ODM capabilities
        </h2>
        <ul role="list" className="mt-3 grid gap-3 md:grid-cols-3">
          {relatedCapabilities.map(({ title, href }) => (
            <li key={href}>
              <CompactLinkCard title={title} href={href} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
