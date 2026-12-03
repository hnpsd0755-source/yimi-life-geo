import Image from "next/image";
import Link from "next/link";

type ProjectStep = {
  title: string;
  description: string;
  image: { src: string; alt: string; crop?: string };
  link?: { href: string; label: string };
};

export const projectWorkflowTitle = "OEM Customization Process";

const steps: ProjectStep[] = [
  {
    title: "Agree on the scope",
    description: "Share the model, market, quantity and customization needs. We confirm the options.",
    image: {
      src: "/oem-odm/process-scope-ai-v4.webp",
      alt: "Two matching navy oximeters and an example brief for Germany, 2,000 units, blue housing and a branded box",
      crop: "object-[77%_center] sm:object-center",
    },
    link: { href: "/manufacturing-quality#model-documentation", label: "View model documents" },
  },
  {
    title: "Prepare your artwork",
    description: "Use our gift box template or submit your own artwork. We approve it for print and make box, manual and label samples.",
    image: {
      src: "/oem-odm/process-artwork-ai-v5.webp",
      alt: "Branded navy oximeter beside the printed gift box, dieline and instructions for use",
      crop: "object-[43%_center] sm:object-center",
    },
  },
  {
    title: "Review the sample",
    description: "Check the sample. Agree on any revisions and further checks with us before approval.",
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
      <ol role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ title, description, image, link }, index) => (
          <li key={title} className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-3 overflow-hidden rounded-xl border border-line bg-white p-3 min-[380px]:grid-cols-[6.5rem_minmax(0,1fr)] sm:flex sm:flex-col sm:gap-0 sm:p-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-canvas sm:aspect-video sm:rounded-none">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                className={`object-cover ${image.crop ?? "object-center"}`}
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col sm:p-4">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-800">
                  {index + 1}
                </span>
                <h4 className="text-sm font-semibold text-ink sm:text-base">{title}</h4>
              </div>
              <p className="mt-1.5 text-sm leading-5 text-copy sm:leading-6">{description}</p>
              {link && (
                <div className="mt-auto pt-1">
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    {link.label}
                    <span aria-hidden="true" className="shrink-0 no-underline">→</span>
                  </Link>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-2 text-xs text-copy">AI-generated process illustrations</figcaption>
    </figure>
  );
}
