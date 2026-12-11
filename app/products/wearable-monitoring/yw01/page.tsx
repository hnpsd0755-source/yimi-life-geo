import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { yw01Specs } from "../specifications";
import { WearableProductDetail } from "../WearableProductDetail";

const title = "YW01 Wrist Pulse Oximeter | YimiLife";
const description = "Review the YimiLife YW01 wrist pulse oximeter with a wired finger probe, OLED display and Bluetooth 5.3 BLE. See specifications and OEM/ODM inquiry options.";
const url = "/products/wearable-monitoring/yw01";
const image = "/products/wearable/yw01-wrist-oximeter-with-probe.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [image] },
};

export default function YW01DetailPage() {
  return (
    <WearableProductDetail
      model="YW01"
      title="YW01 Wrist Pulse Oximeter"
      description="Wrist-worn SpO₂ and pulse rate monitoring with a wired finger probe, an OLED display and Bluetooth 5.3 BLE."
      specifications={yw01Specs}
      photo={{ src: image, alt: "YimiLife YW01 wrist pulse oximeter connected to its wired finger probe" }}
    >
      <section className="site-section-compact site-container" aria-labelledby="yw01-sensors">
        <div className="grid gap-4 rounded-2xl border border-line p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-7">
          <div>
            <h2 id="yw01-sensors" className="scroll-mt-28 text-2xl font-semibold tracking-tight sm:text-3xl">External Finger Probe</h2>
            <p className="mt-2 text-sm leading-6 text-copy">The wired finger probe connects to the wrist unit through its USB-C port.</p>
          </div>
          <div className="mx-auto w-full max-w-48 overflow-hidden rounded-xl border border-line bg-canvas sm:mx-0">
            <Image
              src="/products/wearable/yw01-wired-finger-probe-detail.webp"
              alt="Close-up of the YW01 finger probe and its cable"
              width={520}
              height={700}
              sizes="192px"
              className="h-auto w-full mix-blend-multiply"
            />
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-canvas" aria-labelledby="yw01-records">
        <div className="site-container grid gap-3 py-7 sm:grid-cols-2">
          <CapabilityCard
            as="article"
            heading="h2"
            titleId="yw01-records"
            title="On-Device Recording"
            description="Stores up to four SpO₂ and pulse rate recordings, up to 15 hours per recording at 4-second intervals."
          />
          <CapabilityCard
            as="article"
            heading="h2"
            title="Bluetooth App Sync"
            description="Sync recorded data to the YiMi Health app over Bluetooth 5.3 BLE. The app supports iOS 16.0 or later and Android 6.0 or later."
          />
        </div>
      </section>
      <section className="border-y border-line bg-canvas" aria-labelledby="model-documents">
        <div className="site-container py-7">
          <h2 id="model-documents" className="text-xl font-semibold tracking-tight">Model Documentation &amp; Integration</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-copy">Request YW01 documentation for your intended use and destination market. Include any Bluetooth data and system integration requirements in your inquiry.</p>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/manufacturing-quality#model-documentation" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View Document Library</Link>
            <Link href="/oem-odm#bluetooth-sdk" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">View ODM Connectivity</Link>
            <Link href="/technology#wearable-applications" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">Explore Wearable Engineering</Link>
          </div>
        </div>
      </section>
    </WearableProductDetail>
  );
}
