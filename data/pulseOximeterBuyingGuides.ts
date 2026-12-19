import { customTiming, fingertipMinimums, shippingNote, standardTiming } from "@/data/fingertipOrdering";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";
import { fdaK240092ModelNames, regulatoryDirectory, regulatoryFiles } from "@/data/regulatoryRecords";

export const pulseOximeterGuideSlugs = {
  fda: "verify-fda-510k-pulse-oximeter",
  manufacturing: "pulse-oximeter-manufacturing-process",
} as const;

export function getBuyingGuideHref(slug: string) {
  return `/resources/${slug}`;
}

type GuideLink = { href: string; label: string };
type GuidePhoto = { src: string; alt: string };

type BuyingGuide = {
  slug: string;
  title: string;
  description: string;
  image: GuidePhoto & { fit: "cover" | "contain" };
  record?: { number: string; date: string; url: string; pdf: string; modelCount: number };
  sections: readonly {
    id: string;
    label: string;
    title: string;
    paragraphs: readonly string[];
    links: readonly GuideLink[];
    photo?: GuidePhoto;
  }[];
};

export const pulseOximeterBuyingGuides: readonly BuyingGuide[] = [
  {
    slug: pulseOximeterGuideSlugs.fda,
    title: "How to Verify FDA 510(k) Clearance for a Pulse Oximeter",
    description: "Use K240092 as an example to check the applicant, the exact model on your quote and the intended use.",
    image: {
      src: `${regulatoryDirectory}/${regulatoryFiles.fda}.webp`,
      alt: "First page of the FDA 510(k) decision letter for K240092",
      fit: "contain",
    },
    record: {
      number: "K240092",
      date: "October 25, 2024",
      url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240092",
      pdf: `${regulatoryDirectory}/${regulatoryFiles.fda}.pdf`,
      modelCount: fdaK240092ModelNames.size,
    },
    sections: [
      {
        id: "record",
        label: "FDA record",
        title: "Check the original FDA record",
        paragraphs: [
          "Ask the supplier for the 510(k) number. In the FDA database, match the applicant and device name to the supplier’s documents. Check the decision and its date, then save the record with your quote.",
        ],
        links: [{ href: "/manufacturing-quality#fda-documentation", label: "View the letter and listed models" }],
      },
      {
        id: "model",
        label: "Model & use",
        title: "Match the model and intended use",
        paragraphs: [
          "Look for the full model number, including any suffix. For example, K240092 lists YM403. A similar housing or a shared product name alone cannot confirm that another model is covered.",
          "Read the indications for use in the decision letter. Ask which documents apply to the exact display, connectivity options and intended use in your proposal.",
        ],
        links: [{ href: "/products/pulse-oximeter/ym403", label: "Review the YM403 configuration" }],
      },
      {
        id: "private-label",
        label: "Private label",
        title: "Agree on labeling responsibilities",
        paragraphs: [
          "Share your brand, destination market and proposed changes to the device, packaging or instructions. Agree in writing who will supply the documents and review the labels for that market.",
          "A U.S. 510(k) record addresses the device and use it describes. Check the documentation for each additional market separately.",
        ],
        links: [{ href: "/manufacturing-quality#credential-documents", label: "Browse documents by market" }],
      },
    ],
  },
  {
    slug: pulseOximeterGuideSlugs.manufacturing,
    title: "Fingertip Pulse Oximeter Manufacturing Process",
    description: "Five checks for a private-label order, from approving a branded sample to agreeing on batch records and delivery terms.",
    image: {
      src: "/homepage/P2/selected/manufacturing-production-line.jpg",
      alt: "YimiLife assembly line at the Shenzhen manufacturing facility",
      fit: "cover",
    },
    sections: [
      {
        id: "sample",
        label: "Sample",
        title: "Approve the sample and artwork",
        paragraphs: [
          "Keep the approved sample, artwork revision and written approval together. Check the model, display, housing color and logo against the order. Confirm the box, labels and instructions before production.",
        ],
        links: [
          { href: expandedProjectWorkflowHref, label: "OEM customization process" },
          { href: "/case-studies/private-label-pulse-oximeter-ym202", label: "YM202 packaging case" },
        ],
      },
      {
        id: "assembly",
        label: "Assembly",
        title: "Check incoming parts and assembly",
        paragraphs: [
          "Ask how the factory identifies the parts for your order. For models with the same housing, check how the assembly team distinguishes display and Bluetooth options. Confirm which incoming inspection records you can review.",
        ],
        links: [{ href: "/manufacturing-quality#manufacturing-operations", label: "See the Shenzhen facility" }],
      },
      {
        id: "calibration",
        label: "Calibration",
        title: "Review production test records",
        paragraphs: [
          "Ask for the checks and records available for your model. YimiLife calibrates each fingertip pulse oximeter with a Fluke simulator. Request clinical performance evidence separately.",
        ],
        photo: {
          src: "/manufacturing-quality/test-workstations/pulse-oximeter.webp",
          alt: "A technician checks fingertip pulse oximeters at the YimiLife production workstation",
        },
        links: [{ href: "/manufacturing-quality#production-calibration", label: "Production testing and calibration" }],
      },
      {
        id: "traceability",
        label: "Traceability",
        title: "Link the shipment to its batch",
        paragraphs: [
          "Agree on the lot number and outgoing inspection records you need. Specify how to check labels and packaging against the approved artwork. Share any sampling requirements before the factory quotes the order.",
        ],
        links: [{ href: "/manufacturing-quality#outgoing-inspection", label: "Outgoing inspection and traceability" }],
      },
      {
        id: "order-terms",
        label: "MOQ & lead times",
        title: "Confirm order quantities and lead times",
        paragraphs: [
          fingertipMinimums,
          standardTiming,
          `${customTiming} ${shippingNote}`,
        ],
        links: [{ href: "/manufacturing-quality#ordering-terms", label: "Review ordering terms" }],
      },
    ],
  },
];
