import Image from "next/image";
import Link from "next/link";
import { companyProfile, companyTelephoneHref } from "@/data/companyProfile";
import { spo2ModulesCategory } from "@/data/spo2Modules";
import { clinicalThermometersCategory, clinicalThermometersHref } from "@/data/thermometerModels";

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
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

const footerColumns = [
  {
    title: "Products",
    links: [
      ["Pulse Oximeters", "/products/pulse-oximeter"],
      ["Blood Pressure Monitors", "/products/blood-pressure-monitor"],
      [clinicalThermometersCategory, clinicalThermometersHref],
      ["Nebulizers", "/products/nebulizers"],
      [spo2ModulesCategory, "/products/monitoring-modules"],
    ],
  },
  {
    title: "Company",
    links: [
      ["OEM/ODM", "/oem-odm"],
      ["Manufacturing & Quality", "/manufacturing-quality"],
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Insights",
    links: [
      ["All Insights", "/resources"],
      ["Technology", "/technology"],
    ],
  },
];

const trustItems = [
  "ISO 13485 Quality Management System",
  "B2B OEM/ODM Project Support",
  `Pulse Oximeters · Blood Pressure Monitors · ${clinicalThermometersCategory}`,
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-12 xl:grid-cols-[0.9fr_1.6fr]">
          <div>
            <Link href="/" className="inline-flex flex-col items-start gap-2" aria-label="YimiLife homepage">
              <span className="rounded-md bg-white px-2 py-1">
                <Image
                  src="/homepage/P2/Yimilife-logo.png"
                  alt="YimiLife"
                  width={3041}
                  height={649}
                  sizes="148px"
                  className="h-auto w-[148px]"
                />
              </span>
              <p className="text-xs font-medium text-slate-400">Medical Device OEM/ODM Manufacturer</p>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
              YimiLife supports overseas healthcare brands with{" "}
              <Link href="/products/pulse-oximeter" className="font-semibold text-brand-300 underline underline-offset-4 hover:text-brand-200">
                pulse oximeter
              </Link>
              {", "}
              <Link href="/products/blood-pressure-monitor" className="font-semibold text-brand-300 underline underline-offset-4 hover:text-brand-200">
                blood pressure monitor
              </Link>{" "}
              and wearable monitoring device OEM/ODM projects under an ISO 13485 quality system.
            </p>

            <div className="mt-6 grid gap-2 text-sm text-slate-300">
              {trustItems.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-300" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm text-slate-300">
              <p className="font-semibold text-white">{companyProfile.contactName}</p>
              <a href={companyTelephoneHref} className="underline underline-offset-4 hover:text-white">
                {companyProfile.telephone}
              </a>
              <a href={"mailto:" + companyProfile.email} className="break-all underline underline-offset-4 hover:text-white">
                {companyProfile.email}
              </a>
            </div>

            <div className="mt-4">
              <Link
                href="/contact"
                className="button-primary"
              >
                Submit Project Requirements
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-semibold text-brand-200">{column.title}</p>
                <div className="mt-5 grid gap-3">
                  {column.links.map(([label, href]) => (
                    <Link
                      key={`${column.title}-${label}-${href}`}
                      href={href}
                      className="text-sm leading-6 text-slate-300 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-y border-white/10 py-6">
          <p className="text-sm font-semibold text-white">B2B project information</p>
          <p className="mt-2 max-w-4xl text-xs leading-6 text-slate-400">
            Product information on this website is intended for B2B OEM/ODM project evaluation. Product configuration, documentation scope, verification items and target-market responsibilities should be confirmed according to each project agreement and applicable regulatory requirements.
          </p>
        </div>

        <div className="mt-8">
          <div className="grid gap-4 text-xs leading-6 text-slate-400 md:grid-cols-[1fr_auto]">
            <p>© {new Date().getFullYear()} {companyProfile.legalName} All rights reserved.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link>
            </div>
          </div>

          <p className="mt-4 max-w-4xl text-xs leading-6 text-slate-500">
            Fluke Index 2 references on this website refer to pulse oximeter production-line calibration and verification workflows under defined product and verification conditions. They are not clinical validation claims or guarantees of clinical accuracy for every product configuration.
          </p>
        </div>
      </div>
    </footer>
  );
}
