import { isDemoSite, siteOrigin, siteUrl } from "@/data/siteUrl";
import { regulatoryMilestones } from "@/data/regulatoryRecords";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { companyProfile } from "@/data/companyProfile";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Medical Device OEM/ODM Manufacturer | YimiLife",
    template: "%s",
  },
  description:
    "YimiLife is an ISO 13485 medical device OEM/ODM manufacturer for pulse oximeters, blood pressure monitors, private-label customization and overseas healthcare projects.",
  applicationName: "YimiLife",
  authors: [
    {
      name: companyProfile.legalName,
    },
  ],
  creator: companyProfile.legalName,
  publisher: companyProfile.legalName,
  keywords: [
    "medical device OEM/ODM manufacturer",
    "medical device manufacturer China",
    "home healthcare device manufacturer",
    "pulse oximeter OEM manufacturer",
    "blood pressure monitor OEM manufacturer",
    "private label medical device manufacturer",
    "ISO 13485 medical device manufacturer",
    "PulseMatrix signal platform",
  ],
  robots: {
    index: !isDemoSite,
    follow: true,
    googleBot: {
      index: !isDemoSite,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "YimiLife",
    url: siteOrigin,
    title: "Medical Device OEM/ODM Manufacturer | YimiLife",
    description:
      "ISO 13485 medical device OEM/ODM manufacturing for pulse oximeters and blood pressure monitors, with private-label customization and production verification.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl("/#organization"),
      name: "YimiLife",
      legalName: companyProfile.legalName,
      foundingDate: companyProfile.foundingDate,
      email: companyProfile.email,
      telephone: companyProfile.telephone,
      contactPoint: {
        "@type": "ContactPoint",
        name: companyProfile.contactName,
        contactType: "OEM/ODM inquiries",
        telephone: companyProfile.telephone,
        email: companyProfile.email,
      },
      url: siteOrigin,
      brand: {
        "@type": "Brand",
        name: "YimiLife",
      },
      description:
        "YimiLife is an ISO 13485 medical device OEM/ODM manufacturer in Shenzhen, China, supporting pulse oximeter, blood pressure monitor and wearable monitoring platforms for overseas healthcare buyers.",
      address: {
        "@type": "PostalAddress",
        ...companyProfile.address,
      },
      subjectOf: regulatoryMilestones.map(({ title, scope, number, anchor }) => ({
        "@type": "DigitalDocument",
        name: title,
        description: scope,
        identifier: number,
        url: siteUrl(`/manufacturing-quality#${anchor}`),
      })),
      knowsAbout: [
        "Medical device OEM/ODM manufacturing",
        "Pulse oximeter manufacturing",
        "Blood pressure monitor manufacturing",
        "Wearable monitoring and connected health device design",
        "SpO2 monitoring",
        "PI 0.1% low-perfusion",
        "Performance under motion conditions",
        "SpO₂ performance across diverse skin pigmentation",
        "Bluetooth SDK integration",
        "ISO 13485 quality management system",
      ],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      url: siteOrigin,
      name: "YimiLife",
      publisher: {
        "@id": siteUrl("/#organization"),
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd),
          }}
        />

        <a href="#main-content" className="button-primary fixed top-2 left-2 z-[60] -translate-y-[150%] focus:translate-y-0">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content" tabIndex={-1} className="scroll-mt-24 outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
