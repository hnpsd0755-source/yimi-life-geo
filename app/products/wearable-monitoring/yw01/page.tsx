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
      description="The wrist unit displays SpO₂ and pulse rate readings from a wired finger probe."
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
      <section className="border-y border-line bg-canvas [&_h2]:scroll-mt-32" aria-labelledby="yw01-records">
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
            titleId="yw01-sync"
            title="Bluetooth App Sync"
            description="Sync recorded data to the YiMi Health app over Bluetooth 5.3 BLE. The app supports iOS 16.0 or later and Android 6.0 or later."
          />
          <div className="flex flex-wrap gap-x-5 sm:col-span-2">
            <Link href="/oem-odm#bluetooth-sdk" className="text-link underline">Bluetooth Integration</Link>
            <Link href="/technology#wearable-applications" className="text-link underline">Wearable Engineering</Link>
          </div>
        </div>
      </section>
    </WearableProductDetail>
  );
}
