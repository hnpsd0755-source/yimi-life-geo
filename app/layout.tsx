import { isPublicSite, siteOrigin, siteUrl } from "@/data/siteUrl";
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
    index: isPublicSite,
    follow: true,
    googleBot: {
      index: isPublicSite,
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
  "@type": "WebSite",
  "@id": siteUrl("/#website"),
  url: siteUrl("/"),
  name: "YimiLife",
  publisher: { "@id": siteUrl("/#organization") },
  inLanguage: "en",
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
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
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
