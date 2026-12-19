import Image from "next/image";
import Link from "next/link";
import { companyProfile, companyTelephoneHref } from "@/data/companyProfile";
import { spo2ModulesCategory } from "@/data/spo2Modules";
import { clinicalThermometersCategory, clinicalThermometersHref } from "@/data/thermometerModels";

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
      ["Contact", "/contact#project-inquiry"],
    ],
  },
  {
    title: "Insights",
    links: [
      ["All Insights", "/resources"],
      ["Technology", "/technology"],
      ["Case Studies", "/case-studies"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-slate-950 text-slate-300">
      <div className="site-container pt-8 pb-4 lg:pt-12 lg:pb-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center rounded-lg bg-white px-2" aria-label="YimiLife homepage">
              <Image
                src="/homepage/P2/Yimilife-logo.png"
                alt="YimiLife"
                width={3041}
                height={649}
                sizes="148px"
                className="h-auto w-[148px]"
              />
            </Link>
            <p className="mt-3 text-sm">Medical Device OEM/ODM · Shenzhen, China</p>
            <address className="mt-2 flex flex-wrap items-center gap-x-4 text-sm not-italic lg:flex-col lg:items-start">
              <span className="inline-flex items-center gap-3">
                <span className="font-semibold text-white">{companyProfile.contactName}</span>
                <a href={companyTelephoneHref} className="text-link-inverse">{companyProfile.telephone}</a>
              </span>
              <a href={"mailto:" + companyProfile.email} className="text-link-inverse">{companyProfile.email}</a>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-[1.1fr_1fr_0.8fr] lg:border-0 lg:pt-0">
            {footerColumns.map(({ title, links }) => (
              <div key={title} className="group last:col-span-2 sm:last:col-span-1">
                <p className="text-sm font-semibold text-white">{title}</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 sm:flex-col">
                  {links.map(([label, href]) => (
                    <li key={href} className="w-full max-sm:group-last:w-auto">
                      <Link href={href} className="inline-flex min-h-11 items-center py-1 text-sm leading-5 hover:text-brand-200 hover:underline hover:underline-offset-4">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-3 text-xs leading-5 text-slate-300">
          <p>© {new Date().getFullYear()} {companyProfile.legalName} All rights reserved.</p>
          <Link href="/sitemap.xml" className="inline-flex min-h-11 items-center hover:text-white hover:underline">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
