import { getPulseOximeterDetailHref, pulseOximeterModels } from "@/data/pulseOximeterModels";
import type { Metadata } from "next";
import { ProductTrail } from "@/components/products/ProductTemplates";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import Link from "next/link";
import { fingertipSpecificationsHref } from "../pulse-oximeter/_data/fingertip-specifications";
import { PediatricModelGrid } from "@/components/products/pulse-oximeter/PediatricModels";
import { pulseOximeterImages } from "@/data/pulseOximeterImages";
import { siteUrl } from "@/data/siteUrl";

const title = "Pediatric Fingertip Pulse Oximeters | YimiLife";
const description = "Compare YimiLife YM601 and YM603 pediatric fingertip pulse oximeters. Review their individual designs, model documents and private-label quote options.";
const canonical = siteUrl("/products/pediatric-pulse-oximeter");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [pulseOximeterImages.YM601] },
};

export default function PediatricPulseOximeterPage() {
  return (
    <ProductCategoryPage
      catalog={{
        section: "pediatric",
        items: pulseOximeterModels.filter(({ targetUser }) => targetUser === "Child")
          .map(({ model }) => ({ name: model, href: getPulseOximeterDetailHref(model) })),
      }}
      title="Pediatric Fingertip Pulse Oximeters"
      description="Compare two finger clips for children. Both have a 0.96-inch TFT display and an optional buzzer."
      modelsId="pediatric-models"
      breadcrumbs={<ProductTrail current="Pediatric" category={{
        title: "Fingertip", href: "/products/fingertip-pulse-oximeter",
        parent: { title: "Pulse Oximeters", href: "/products/pulse-oximeter" },
      }} />}
      modelCards={<div id="pediatric-order" className="scroll-mt-28">
        <PediatricModelGrid />
      </div>}
      specifications={
        <div id="pediatric-documents" className="scroll-mt-28">
          <Link id="pediatric-specifications" className="text-link scroll-mt-28 underline" href={fingertipSpecificationsHref}>
            View Fingertip Specifications for YM601 and YM603
          </Link>
        </div>
      }
      faq={[
        { question: "Which designs can I compare?", answer: "Select a thumbnail on either card to preview the available colors and animal designs." },
        { question: "How do I specify a pediatric model?", answer: "Select a design and request a quote. The form includes the model and design. You can edit both and add your buzzer preference and destination market." },
      ]}
    />
  );
}
