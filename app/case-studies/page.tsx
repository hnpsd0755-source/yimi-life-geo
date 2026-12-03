import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";

const pageTitle = "OEM/ODM Case Studies";
const pageDescription =
  "See how a buyer reviewed a private-label pulse oximeter sample, agreed on a configuration change and signed off on mass production.";

export const metadata: Metadata = {
  title: `${pageTitle} | YimiLife`,
  description: pageDescription,
  alternates: {
    canonical: "https://www.yimilife.com/case-studies",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: `${pageTitle} | YimiLife`,
    description: pageDescription,
    url: "https://www.yimilife.com/case-studies",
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
    title: "Bluetooth and SDK integration",
    href: "/oem-odm#bluetooth-sdk",
  },
  {
    title: "Manufacturing and quality system",
    href: "/manufacturing-quality#quality-system",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.yimilife.com/case-studies#webpage",
  url: "https://www.yimilife.com/case-studies",
  name: pageTitle,
  description: pageDescription,
  publisher: {
    "@type": "Organization",
    name: "Shenzhen YimiLife Technology Co., Ltd.",
    url: "https://www.yimilife.com/",
  },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
        <div className="site-container py-9 sm:py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {pageTitle}
          </h1>
        </div>
      </section>

      <section id="private-label-pulse-oximeter" className="site-section-compact scroll-mt-28" aria-labelledby="private-label-project-title">
        <article className="site-container">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-8 lg:p-10">
            <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:gap-8 lg:gap-12">
              <div>
                <h2 id="private-label-project-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                  Private-label pulse oximeter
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
              <figure className="overflow-hidden rounded-xl border border-line bg-canvas">
                <div className="relative h-40 sm:h-52 lg:h-60">
                  <Image
                    src="/oem-odm/oximeter-reference.webp"
                    alt="Catalog view of the black reference fingertip pulse oximeter"
                    fill
                    sizes="(min-width: 1280px) 490px, (min-width: 640px) 42vw, 88vw"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <figcaption className="border-t border-line px-4 py-2.5 text-center text-xs text-copy">
                  Black reference model · Catalog image
                </figcaption>
              </figure>
            </div>
            <section id="buyer-email-excerpts" className="mt-6 scroll-mt-28 border-t border-line pt-5" aria-labelledby="buyer-email-excerpts-title">
              <h3 id="buyer-email-excerpts-title" className="text-lg font-semibold text-ink">Buyer email excerpts</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <figure className="rounded-xl border border-line bg-canvas p-4 sm:p-5">
                  <figcaption>
                    <p className="text-sm font-semibold text-ink">Request to keep the spring configuration</p>
                    <time dateTime="2026-09-30" className="mt-1 block text-xs text-copy">30 September 2026</time>
                  </figcaption>
                  <blockquote className="mt-3 border-l-2 border-brand-500 pl-3 text-sm leading-6 text-ink">
                    <p>
                      &ldquo;And thank you for understanding our needs about the
                      springs, to make mass production with the springs as in
                      the black model.&rdquo;
                    </p>
                  </blockquote>
                </figure>
                <figure className="rounded-xl border border-line bg-canvas p-4 sm:p-5">
                  <figcaption>
                    <p className="text-sm font-semibold text-ink">Written approval to begin production</p>
                    <time dateTime="2026-10-21" className="mt-1 block text-xs text-copy">21 October 2026</time>
                  </figcaption>
                  <blockquote className="mt-3 border-l-2 border-brand-500 pl-3 text-sm leading-6 text-ink">
                    <p>
                      &ldquo;I am happy to tell you that we have checked all the
                      documents and that you can start the mass production!&rdquo;
                    </p>
                  </blockquote>
                </figure>
              </div>
            </section>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/contact#project-inquiry" className="button-primary gap-2">
                Discuss a Similar Project
                <ArrowIcon />
              </Link>
              <Link href={expandedProjectWorkflowHref} scroll={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline-offset-4 hover:underline">
                View the OEM/ODM customization process
              </Link>
            </div>
          </div>
        </article>
      </section>

      <section className="site-container pb-10 lg:pb-14" aria-labelledby="related-capabilities-title">
        <h2 id="related-capabilities-title" className="text-xl font-semibold tracking-tight text-slate-950">
          Related OEM/ODM capabilities
        </h2>
        <ul role="list" className="mt-3 grid gap-3 md:grid-cols-3">
          {relatedCapabilities.map(({ title, href }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:border-brand-400 hover:text-brand-950">
                {title}
                <ArrowIcon className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
