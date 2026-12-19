"use client";

import Image from "next/image";
import Link from "next/link";
import { EvidenceCard } from "@/components/cards/EvidenceCard";
import { useState } from "react";
import { fdaK240092ModelNames, regulatoryFiles, regulatoryDirectory as documentDirectory } from "@/data/regulatoryRecords";
import { getPulseOximeterDetailHref, pulseOximeterModels } from "@/data/pulseOximeterModels";

type DocumentDetails = {
  id: string;
  fileName: string;
  title: string;
  number: string;
  issuer: string;
  date: string;
  dateLabel: string;
  scope: string;
  imageWidth: number;
  pages: number;
  catalogModels?: string[];
  reference?: { href: string; label: string };
};

const qualitySystemDocument: DocumentDetails = {
  id: "iso-13485",
  fileName: regulatoryFiles.iso,
  title: "ISO 13485:2016",
  number: "CN25/00008755",
  issuer: "SGS United Kingdom Ltd",
  date: "March 4, 2026 to March 3, 2029",
  dateLabel: "Certificate dates",
  scope: "Design, manufacture and distribution of pulse oximeters and upper arm electronic blood pressure monitors.",
  imageWidth: 509,
  pages: 1,
};

const credentialDocuments: (DocumentDetails & { market: string; products: string[] })[] = [
  {
    id: "eu-mdr-documentation",
    market: "eu",
    products: ["pulse-oximeter", "blood-pressure-monitor"],
    fileName: regulatoryFiles.euScope,
    title: "EU MDR Quality Management System Certificate",
    number: "FI26/1008021",
    issuer: "SGS Fimko Oy",
    date: "April 2, 2026 to April 1, 2031",
    dateLabel: "Certificate dates",
    scope: "Regulation (EU) 2017/745, Annex IX (I and III). Pulse oximeters and blood pressure monitors listed in the certificate attachment.",
    imageWidth: 557,
    pages: 3,
    reference: {
      href: `${documentDirectory}/${regulatoryFiles.euScope}.pdf#page=3`,
      label: "View Device Scope (PDF, page 3)",
    },
  },
  {
    id: "fda-documentation",
    market: "us",
    products: ["pulse-oximeter"],
    fileName: regulatoryFiles.fda,
    title: "U.S. FDA 510(k) Decision Letter",
    number: "K240092",
    issuer: "U.S. Food and Drug Administration",
    date: "October 25, 2024",
    dateLabel: "Decision date",
    scope: `The FDA decision letter lists ${fdaK240092ModelNames.size} pulse oximeter models. See the letter for the full model list and indications for use.`,
    catalogModels: pulseOximeterModels
      .filter(({ model }) => fdaK240092ModelNames.has(model))
      .map(({ model }) => model),
    imageWidth: 557,
    pages: 3,
    reference: {
      href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240092",
      label: "Verify in Devices@FDA",
    },
  },
  {
    id: "china-documentation",
    market: "china",
    products: ["pulse-oximeter"],
    fileName: regulatoryFiles.fingertip,
    title: "China Registration: Fingertip Pulse Oximeter",
    number: "粤械注准20242070721",
    issuer: "Guangdong Medical Products Administration",
    date: "June 1, 2024 to May 31, 2029",
    dateLabel: "Registration dates",
    scope: "Fingertip pulse oximeter. The registration certificate lists the applicable models and intended use.",
    imageWidth: 510,
    pages: 1,
  },
  {
    id: "china-handheld-documentation",
    market: "china",
    products: ["pulse-oximeter"],
    fileName: regulatoryFiles.handheld,
    title: "China Registration: Handheld Pulse Oximeter",
    number: "粤械注准20252070501",
    issuer: "Guangdong Medical Products Administration",
    date: "April 8, 2025 to April 7, 2030",
    dateLabel: "Registration dates",
    scope: "Class II registration for handheld pulse oximeter models YH01 and YH02.",
    imageWidth: 510,
    pages: 1,
  },
  {
    id: "china-blood-pressure-documentation",
    market: "china",
    products: ["blood-pressure-monitor"],
    fileName: regulatoryFiles.bloodPressure,
    title: "China Registration: Upper Arm Electronic Blood Pressure Monitor",
    number: "粤械注准20262070786",
    issuer: "Guangdong Medical Products Administration",
    date: "July 24, 2026 to July 23, 2031",
    dateLabel: "Registration dates",
    scope: "Class II registration for upper arm electronic blood pressure monitor models YP7101, YP7201 and YP7202.",
    imageWidth: 510,
    pages: 1,
  },
];

const productOptions = [
  ["all", "All products"],
  ["pulse-oximeter", "Pulse Oximeter"],
  ["blood-pressure-monitor", "Blood Pressure Monitor"],
];

const marketOptions = [
  ["all", "All markets"],
  ["eu", "European Union"],
  ["us", "United States"],
  ["china", "China"],
];

function DocumentCard({
  document,
  marketLabel,
}: {
  document: DocumentDetails;
  marketLabel?: string;
}) {
  const pdf = `${documentDirectory}/${document.fileName}.pdf`;

  return (
    <EvidenceCard
      id={document.id}
      document
      media={
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${document.title} preview as PDF (new tab)`}
          className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-1.5 transition hover:border-brand-500 sm:p-2"
        >
          <Image
            src={`${documentDirectory}/${document.fileName}.webp`}
            alt={`Document preview of ${document.title} ${document.number}, issued by ${document.issuer}`}
            width={document.imageWidth}
            height={720}
            sizes="(min-width: 640px) 128px, 80px"
            className="max-h-full w-full object-contain"
          />
        </a>
      }
      details={
        <>
          <p className="text-sm leading-6 text-slate-700">
            {document.scope}
          </p>
          {document.catalogModels && document.catalogModels.length > 0 && (
            <details className="mt-3 rounded-lg border border-slate-200 bg-slate-50">
              <summary className="min-h-11 cursor-pointer px-3 py-3 text-sm font-semibold text-slate-900">
                FDA-listed models with product pages
              </summary>
              <ul className="flex flex-wrap gap-x-4 border-t border-slate-200 px-3 text-sm">
                {document.catalogModels.map((model) => (
                  <li key={model}>
                    <Link href={getPulseOximeterDetailHref(model)} className="inline-flex min-h-11 items-center font-semibold text-brand-800 underline underline-offset-4">
                      {model}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open original ${document.title} (PDF, new tab)`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 underline underline-offset-4"
            >
              View Original PDF
              <span className="text-xs font-normal text-slate-600">
                {document.pages} {document.pages === 1 ? "page" : "pages"}
              </span>
            </a>
            {document.reference && (
              <a
                href={document.reference.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4"
              >
                {document.reference.label}
              </a>
            )}
          </div>
        </>
      }
    >
      <div className="min-w-0">
        {marketLabel && (
          <p className="text-xs font-medium text-slate-600">{marketLabel}</p>
        )}
        <p className="mt-1 break-words text-sm font-semibold text-brand-800">{document.number}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-slate-950 sm:text-xl">
          {document.title}
        </h3>
        <dl className="mt-3 space-y-1.5 text-sm leading-5 text-slate-600">
          <div>
            <dt className="sr-only">Issuer</dt>
            <dd>{document.issuer}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-slate-700">{document.dateLabel}: </dt>
            <dd className="inline">{document.date}</dd>
          </div>
        </dl>
      </div>
    </EvidenceCard>
  );
}

export function QualitySystemDocuments() {
  return (
    <section id="quality-system" aria-labelledby="quality-system-title" className="site-container scroll-mt-28 pb-8 sm:pb-12 lg:pb-16">
      <h2 id="quality-system-title" className="mb-5 text-3xl font-semibold tracking-tight text-slate-950">
        Quality System
      </h2>
      <div className="max-w-3xl">
        <DocumentCard document={qualitySystemDocument} />
      </div>
    </section>
  );
}

export function RegulatoryDocuments() {
  const [product, setProduct] = useState("all");
  const [market, setMarket] = useState("all");
  const matchingDocuments = credentialDocuments.filter((document) =>
    (product === "all" || document.products.includes(product)) &&
    (market === "all" || document.market === market),
  );
  return (
    <section id="credential-documents" className="site-container scroll-mt-28 pb-8 sm:pb-12 lg:pb-16">
      <div id="model-documentation" className="mb-6 scroll-mt-28">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
            Regulatory Documents by Market
          </h2>
          <Link href="#documents-by-model" className="text-link underline">Browse by model <span aria-hidden="true" className="ml-2">↑</span></Link>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          25+ FDA / MDR / NMPA certified models. Check the relevant document for the model and market you are evaluating.
        </p>
      </div>

      <div className="mb-5 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex sm:flex-wrap sm:items-end">
        <div className="grid min-w-0 gap-1 text-sm font-semibold text-slate-900">
          <label htmlFor="regulatory-product">Product</label>
          <select
            id="regulatory-product"
            value={product}
            onChange={(event) => setProduct(event.target.value)}
            className="min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900"
          >
            {productOptions.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-1 text-sm font-semibold text-slate-900">
          <label htmlFor="regulatory-market">Market</label>
          <select
            id="regulatory-market"
            value={market}
            onChange={(event) => setMarket(event.target.value)}
            className="min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900"
          >
            {marketOptions.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <p role="status" className="w-full text-sm text-slate-600 sm:ml-auto sm:w-auto sm:pb-3">
          {matchingDocuments.length} {matchingDocuments.length === 1 ? "document" : "documents"}
        </p>
      </div>

      {matchingDocuments.length === 0 && (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
          No documents are listed for this combination. Change a filter or{" "}
          <Link href="/contact?request=quality-documents#project-inquiry" className="text-link underline">request documents for your market</Link>.
        </p>
      )}

      <div className="site-card-grid md:grid-cols-2">
        {matchingDocuments.map((document) => (
          <DocumentCard
            key={document.id}
            document={document}
            marketLabel={marketOptions.find(([value]) => value === document.market)?.[1]}
          />
        ))}
      </div>
    </section>
  );
}
