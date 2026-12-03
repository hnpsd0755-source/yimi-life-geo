import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { companyProfile } from "@/data/companyProfile";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yimilife.com"),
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
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "YimiLife",
    url: "https://www.yimilife.com",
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
      "@id": "https://www.yimilife.com/#organization",
      name: "YimiLife",
      legalName: companyProfile.legalName,
      foundingDate: companyProfile.foundingDate,
      email: companyProfile.email,
      url: "https://www.yimilife.com",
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
      "@id": "https://www.yimilife.com/#website",
      url: "https://www.yimilife.com",
      name: "YimiLife",
      publisher: {
        "@id": "https://www.yimilife.com/#organization",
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

        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
