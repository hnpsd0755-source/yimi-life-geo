import { ProcessStepCard, type ProcessStep } from "@/components/cards/ProcessStepCard";

export const projectWorkflowTitle = "OEM Customization Process";

const steps: ProcessStep[] = [
  {
    title: "Agree on the scope",
    description: "Share your model, market, order size and customization needs. We confirm the available options.",
    image: {
      src: "/oem-odm/process-scope-ai-v4.webp",
      alt: "Two matching navy oximeters and an example brief for Germany, 2,000 units, blue housing and a branded box",
      crop: "object-[77%_center] sm:object-center",
    },
    link: { href: "/manufacturing-quality#documents-by-model", label: "View model documents" },
  },
  {
    title: "Prepare your artwork",
    description: "Send your logo and packaging artwork. We prepare box, manual and label samples for review.",
    image: {
      src: "/oem-odm/process-artwork-ai-v5.webp",
      alt: "Branded navy oximeter beside the printed gift box, dieline and instructions for use",
      crop: "object-[43%_center] sm:object-center",
    },
  },
  {
    title: "Review the sample",
    description: "Check the device and printed samples. Agree on any revisions with our team.",
    image: {
      src: "/oem-odm/process-sample-ai-v5.webp",
      alt: "Two matching navy oximeters with softened example logos, one opened for inspection",
    },
  },
  {
    title: "Approve production",
    description: "Confirm the final configuration, artwork and order terms. Give written approval to start production.",
    image: {
      src: "/oem-odm/process-release-ai-v5.webp",
      alt: "An illustrative production approval email beside the navy sample and matching printed gift box",
    },
    link: { href: "/manufacturing-quality#ordering-terms", label: "View fingertip MOQ & lead times" },
  },
];

export const projectWorkflowSchemaSteps = steps.map(({ title, description }, index) => ({
  "@type": "HowToStep",
  position: index + 1,
  name: title,
  text: description,
}));

export function ProjectWorkflow() {
  return (
    <figure>
      <ol role="list" className="site-card-grid sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <ProcessStepCard key={step.title} {...step} number={index + 1} heading="h3" />
        ))}
      </ol>
      <figcaption className="mt-2 text-xs text-copy">AI-generated process illustrations</figcaption>
    </figure>
  );
}
