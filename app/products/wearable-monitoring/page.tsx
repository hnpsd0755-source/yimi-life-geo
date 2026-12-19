import { clinicalThermometersHref } from "@/data/thermometerModels";
import { yw01Specs, ys01Specs } from "./specifications";
import { siteOrigin, siteUrl } from "@/data/siteUrl";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { ProductModelGrid, ProductTrail } from "@/components/products/ProductTemplates";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { getPulseOximeterInquiryHref } from "@/data/pulseOximeterModels";

const canonical = siteUrl("/products/wearable-monitoring");
const pulseOximeterPath = "/products/pulse-oximeter";
const title = "Wearable Pulse Oximeters | YimiLife OEM/ODM";
const description = "Compare the YW01 wrist pulse oximeter and YS01 infant foot-worn pulse oximeter for your OEM/ODM project. Review model specifications and request product information.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "YimiLife", type: "website" },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin },
    { "@type": "ListItem", position: 2, name: "Pulse Oximeters", item: siteUrl(pulseOximeterPath) },
    { "@type": "ListItem", position: 3, name: "Wearable Pulse Oximeters", item: canonical },
  ],
};

const purchasingFaq = [
  { question: "What does the YW01 measure?", answer: "The YW01 uses an external finger sensor to measure SpO₂ and pulse rate. The wrist unit has an OLED display, local storage and Bluetooth 5.3 BLE." },
  { question: "How are the YW01 and YS01 worn?", answer: "The YW01 is worn on the wrist and uses a separate finger sensor. The YS01 is a foot-worn pulse oximeter for infants." },
  { question: "Can we review wearable system integration and market documents?", answer: "Share the model, intended use, data needs and destination market. Bluetooth data scope, integration deliverables and applicable model documents are reviewed for the project." },
];

export default function WearablePulseOximetersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProductCategoryPage
        title="Wearable Pulse Oximeters"
        description="Compare a wrist unit with a wired finger probe and a foot-worn model for infants."
        breadcrumbs={<ProductTrail category={{ title: "Pulse Oximeters", href: pulseOximeterPath }} current="Wearable" />}
        modelsId="lineup"
        modelCards={
          <div id="wearable-pulse-oximeters" className="scroll-mt-28">
            <ProductModelGrid models={[
              {
                model: "YW01", name: "Wrist Pulse Oximeter", id: "yw01", image: "/products/wearable/yw01-wrist-oximeter-with-probe.webp",
                description: "Wired finger probe, OLED wrist display and Bluetooth 5.3 BLE.",
                href: "/products/wearable-monitoring/yw01", quote: getPulseOximeterInquiryHref("YW01", "quote"),
              },
              {
                model: "YS01", name: "Infant Pulse Oximeter", id: "ys01",
                description: "Worn on an infant’s foot to measure oxygen saturation (SpO₂).",
                href: "/products/wearable-monitoring/ys01", quote: getPulseOximeterInquiryHref("YS01", "quote"),
              },
            ]} />
          </div>
        }
        specificationId="configuration"
        specifications={<>
          <nav aria-label="Jump to model information" className="flex flex-wrap gap-3">
            <a href="#spec-yw01-wrist-pulse-oximeter" className="button-secondary gap-2" aria-label="YW01 Specifications">
              YW01 <span aria-hidden="true">↓</span>
            </a>
            <a href="#ys01-identification" className="button-secondary gap-2" aria-label="YS01 Product Identification">
              YS01 <span aria-hidden="true">↓</span>
            </a>
          </nav>
          <ProductSpecifications showTitle id="spec-yw01-wrist-pulse-oximeter" title="YW01 Specifications" groups={yw01Specs} aliases={["yw01-spec-title"]} />
          <ProductSpecifications showTitle id="ys01-identification" title="YS01 Product Identification" groups={ys01Specs} />
        </>}
        integration={{
          title: "Sensors & Bluetooth Integration",
          legacyId: "cta",
          description: "The YW01 pairs a finger sensor with a Bluetooth wrist unit. Tell us where the sensor will sit and which readings your system needs to record or receive.",
          links: [
            { href: "/oem-odm#bluetooth-sdk", label: "Software & Connectivity" },
            { href: getPulseOximeterInquiryHref(), label: "Discuss a Wearable Project" },
          ],
        }}
        faq={purchasingFaq}
      >
        <details className="site-container mt-5">
          <summary id="wearable-engineering-title" className="cursor-pointer py-3 font-semibold text-brand-800">Wearable SpO₂ Engineering</summary>
          <div className="flex flex-wrap gap-x-5 text-sm text-brand-800 underline underline-offset-4">
            <Link href="/technology#wearable-applications" className="inline-flex min-h-11 items-center">PulseMatrix™ and Wearable Applications</Link>
            <Link href="/technology/low-perfusion-spo2" className="inline-flex min-h-11 items-center">Low Perfusion</Link>
            <Link href="/technology/motion-artifact-rejection" className="inline-flex min-h-11 items-center">Motion Conditions</Link>
            <Link href="/technology/skin-tone-fairness" className="inline-flex min-h-11 items-center">Diverse Skin Pigmentation</Link>
          </div>
        </details>
        <div id="temperature-patch" className="site-container scroll-mt-28">
          <Link href={clinicalThermometersHref} className="text-link underline">Explore Wearable Temperature Patches</Link>
        </div>
      </ProductCategoryPage>
    </>
  );
}
