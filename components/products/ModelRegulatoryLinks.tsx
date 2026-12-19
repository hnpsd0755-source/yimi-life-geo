import Link from "next/link";
import { fdaK240092ModelNames, regulatoryDirectory, regulatoryFiles } from "@/data/regulatoryRecords";

type Family = "fingertip" | "handheld" | "bloodPressure";

function PdfLink({ file, label, page }: { file: keyof typeof regulatoryFiles; label: string; page?: number }) {
  const href = regulatoryDirectory + "/" + regulatoryFiles[file] + ".pdf" + (page ? "#page=" + page : "");
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link underline">
      {label} (PDF)<span className="sr-only">, opens in a new tab</span>
    </a>
  );
}

export function SharedRegulatoryLinks({ family }: { family: Family }) {
  return (
    <section id="model-documents" aria-labelledby="model-documents-title" className="scroll-mt-28 border-t border-line pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
      <h3 id="model-documents-title" className="scroll-mt-28 text-base font-semibold">Regulatory Documents</h3>
      <div id={family === "handheld" ? "handheld-market" : undefined} className="flex scroll-mt-40 flex-wrap gap-x-5">
        <PdfLink file={family} label="China Registration" />
        {family !== "handheld" && <PdfLink file="euScope" label="EU MDR QMS Device Scope" page={3} />}
      </div>
    </section>
  );
}

export function ModelRegulatoryLinks({ model }: { model: string }) {
  return (
    <div id={model === "YM603" ? undefined : "model-documents"} className="flex scroll-mt-28 flex-wrap items-center gap-x-5 border-t border-line pt-2">
      {fdaK240092ModelNames.has(model) && <PdfLink file="fda" label="FDA 510(k) Decision Letter · K240092" />}
      <Link href="/products/fingertip-pulse-oximeter#model-documents" className="text-link gap-2">
        View Shared Documents <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
