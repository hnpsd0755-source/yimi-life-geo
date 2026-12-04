export const pulseOximeterGuideSlugs = {
  fda: "verify-fda-510k-pulse-oximeter",
  manufacturing: "pulse-oximeter-manufacturing-process",
} as const;

export function getBuyingGuideHref(slug: string) {
  return `/resources/${slug}`;
}

type GuideLink = { href: string; label: string };

type BuyingGuide = {
  slug: string;
  title: string;
  description: string;
  image: { src: string; alt: string; fit: "cover" | "contain" };
  sections: readonly { title: string; paragraphs: readonly string[]; links?: readonly GuideLink[] }[];
};

export const pulseOximeterBuyingGuides: readonly BuyingGuide[] = [
  {
    slug: pulseOximeterGuideSlugs.fda,
    title: "How to Verify FDA 510(k) Clearance for a Pulse Oximeter",
    description: "A private-label buyer’s guide to checking the FDA record, matching the model and reviewing the configuration before requesting a quote.",
    image: {
      src: "/manufacturing-quality/documents/fda-k240092-letter.webp",
      alt: "First page of the FDA 510(k) decision letter K240092 for YimiLife pulse oximeters",
      fit: "contain",
    },
    sections: [
      {
        title: "Find the original FDA record",
        paragraphs: [
          "Ask the supplier for the 510(k) number and look up the record in Devices@FDA. Check the applicant, decision, device name and model list against the information in your proposal. Save the link and the decision letter alongside the specification you are evaluating.",
          "YimiLife’s decision K240092 was issued on October 25, 2024, to Shenzhen Yimi Life Technology Co., Ltd. The FDA record lists 24 pulse oximeter models, including YM104, YM403 and YM503.",
        ],
        links: [
          { href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240092", label: "Open K240092 in Devices@FDA" },
          { href: "/manufacturing-quality#fda-documentation", label: "View the decision letter and links to listed models" },
        ],
      },
      {
        title: "Match the proposed model and configuration",
        paragraphs: [
          "Use the exact model identifier on the quote, including any suffix. A product family or housing style can contain several models. Ask the supplier to identify the quoted configuration, including options such as the display or Bluetooth, and which documentation applies to it.",
          "For example, a buyer considering YM403 can start with the model page, check the product configuration, then follow its regulatory links to the original records. Keep the proposed configuration with the inquiry so it can be reviewed together with the intended use.",
        ],
        links: [{ href: "/products/pulse-oximeter/ym403", label: "See the YM403 model, specifications and documents" }],
      },
      {
        title: "Review branding and market responsibilities",
        paragraphs: [
          "For a private-label project, share the destination market, proposed brand and any changes to the product, carton, labels or instructions for use. Ask which records the supplier can provide and which documentation and labeling responsibilities each party will handle.",
          "Use the FDA record to check the U.S. 510(k) decision and evaluate the proposed project against the documents for its destination market. YimiLife’s document library lets you open the relevant records by product and market.",
        ],
        links: [{ href: "/manufacturing-quality#model-documentation", label: "Browse model documents by market" }],
      },
      {
        title: "Request a quote for the models you can use",
        paragraphs: [
          "Include your target market, estimated first-order quantity and any required features. If you already have a model in mind, add it to the request. If you are still comparing, YimiLife can recommend models and send an indicative quote for the proposed scope.",
        ],
      },
    ],
  },
  {
    slug: pulseOximeterGuideSlugs.manufacturing,
    title: "Fingertip Pulse Oximeter Manufacturing Process",
    description: "See what to review from incoming inspection and assembly to Fluke production calibration, batch traceability and private-label order approval.",
    image: {
      src: "/homepage/P2/selected/manufacturing-production-line.jpg",
      alt: "YimiLife assembly line at the Shenzhen manufacturing facility",
      fit: "cover",
    },
    sections: [
      {
        title: "Confirm the model and branded sample",
        paragraphs: [
          "Start with the model and the configuration to be quoted. Confirm the housing color, logo, display and any selected features. The buyer can adapt YimiLife’s gift box template or supply its own artwork for print review and sampling.",
          "Use the approved device and packaging samples to record the agreed appearance, gift box, instructions for use and labels. Resolve any revisions before approving production so the order, artwork and samples refer to the same configuration.",
        ],
        links: [{ href: "/oem-odm?expand=project-workflow#project-workflow", label: "See the OEM customization process" }],
      },
      {
        title: "Review incoming inspection and assembly",
        paragraphs: [
          "At its Shenzhen facility, YimiLife uses incoming inspection, PCBA process control and assembly for its medical device manufacturing. For an OEM order, ask how the agreed model and options are identified in production, and which inspection records are available for your order.",
          "An agreed sample gives purchasing teams a reference for reviewing the housing, labeling and packaging. The selected display, Bluetooth option and other model features belong in the order specification so the configuration is clear at release.",
        ],
        links: [{ href: "/manufacturing-quality#manufacturing-operations", label: "View the Shenzhen manufacturing facility" }],
      },
      {
        title: "Review production testing and calibration",
        paragraphs: [
          "YimiLife’s fingertip pulse oximeters are 100% calibrated with a Fluke simulator. Ask which functional checks and production verification records are available for the proposed model and configuration.",
          "For purchasing review, match the agreed production checks to the order specification, and request model-specific performance documentation for the requirements of your market and intended use.",
        ],
        links: [{ href: "/manufacturing-quality#production-calibration", label: "View production testing and calibration" }],
      },
      {
        title: "Agree on batch traceability and outgoing checks",
        paragraphs: [
          "Before approving the order, agree which configuration, artwork revision, labeling and packaging checks apply at release. Discuss the lot references and outgoing inspection records your team needs to link a shipment to its production batch.",
          "If your team has its own sampling or traceability requirements, share them with the factory while the quote and inspection scope are being agreed.",
        ],
        links: [{ href: "/manufacturing-quality#outgoing-inspection", label: "Review outgoing inspection and traceability" }],
      },
      {
        title: "Plan the first private-label order",
        paragraphs: [
          "Standard fingertip orders start at 500 units. Standard samples take 3 days and production takes 21 days from receipt of advance payment. YimiLife confirms the private-label MOQ by model and the custom sample timing after artwork is finalized.",
          "Provide your target market and estimated first-order quantity when you request a quote. You can specify a model or ask for a recommendation, and include branding or inspection requirements if you already have them.",
        ],
        links: [{ href: "/manufacturing-quality#ordering-terms", label: "Review ordering terms and lead times" }],
      },
    ],
  },
];
