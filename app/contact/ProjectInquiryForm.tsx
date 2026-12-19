"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { inquiryFields, isInquiryFieldRequired, privateLabelQuoteType, productCategories } from "./inquiry-fields";

const fieldClass = "min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 max-sm:text-base! text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-600";
const labelClass = "grid min-w-0 gap-1.5 text-sm font-semibold text-ink";
const sendError = "We could not confirm your submission. Your details are still here. Please try again.";
const subscribeToHydration = () => () => {};

type SubmissionStatus =
  | { kind: "idle" | "submitting" }
  | { kind: "success"; category: string; models: string; quantity: string }
  | { kind: "error"; message: string };

export function ProjectInquiryForm({
  preferenceLine,
  isQuote = false,
  selectedInterest,
  selectedCategory,
  initialRequest,
  studioDesignId,
  isPrivateLabelQuote = false,
}: {
  preferenceLine?: string;
  isQuote?: boolean;
  selectedInterest?: string;
  selectedCategory?: string;
  initialRequest?: string;
  studioDesignId?: string;
  isPrivateLabelQuote?: boolean;
}) {
  const [status, setStatus] = useState<SubmissionStatus>({ kind: "idle" });
  // Keep the server-rendered form from posting before React can handle submission.
  const canSubmit = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const submitting = useRef(false);
  const draft = useRef<{ payload: string; id: string } | null>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const notes = useRef<HTMLTextAreaElement>(null);
  const [designReceived, setDesignReceived] = useState(false);
  const initialNotes = [initialRequest, preferenceLine].filter(Boolean).join("\n");

  function clearPreference() {
    if (!preferenceLine || !notes.current) return;
    notes.current.value = notes.current.value.split("\n").filter((line) => line !== preferenceLine).join("\n");
  }

  useEffect(() => {
    if (!studioDesignId || !window.opener) return;
    const studioOrigin = window.location.origin;
    const studio = window.opener;
    function receiveDesign(event: MessageEvent) {
      if (event.origin !== studioOrigin || event.source !== studio ||
          event.data?.type !== "studio-quote" || event.data.id !== studioDesignId) return;
      const text = event.data.notes;
      if (typeof text !== "string" || !text.trim() || text.length > inquiryFields.request.maxLength) return;
      window.removeEventListener("message", receiveDesign);
      if (!notes.current || notes.current.value || submitting.current) return;
      notes.current.value = text;
      setDesignReceived(true);
    }
    window.addEventListener("message", receiveDesign);
    studio.postMessage({ type: "studio-quote-ready", id: studioDesignId }, studioOrigin);
    return () => window.removeEventListener("message", receiveDesign);
  }, [studioDesignId]);

  useEffect(() => {
    const message = feedback.current;
    if (!message) return;
    message.focus({ preventScroll: true });
    message.scrollIntoView({ behavior: "instant", block: "center" });
  }, [status]);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || submitting.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const payload = JSON.stringify(fields);
    submitting.current = true;
    setStatus({ kind: "submitting" });

    try {
      if (draft.current?.payload !== payload) {
        draft.current = { payload, id: crypto.randomUUID() };
      }

      const response = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, submissionId: draft.current.id }),
      });
      const result = await response.json();

      if (response.ok && result.ok === true) {
        draft.current = null;
        setStatus({
          kind: "success",
          category: String(fields.category).trim(),
          models: String(fields.models ?? "").trim(),
          quantity: String(fields.quantity ?? "").trim(),
        });
      } else {
        setStatus({ kind: "error", message: result.message ?? sendError });
      }
    } catch {
      setStatus({ kind: "error", message: sendError });
    } finally {
      submitting.current = false;
    }
  }

  if (status.kind === "success") {
    return (
      <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5 sm:p-7">
        <p ref={feedback} role="status" tabIndex={-1} className="wrap-anywhere text-base text-ink">
          <strong className="block text-xl text-brand-800">{isQuote ? "Quote request submitted" : "Inquiry submitted"}</strong>
          <span className="mt-2 block">{status.category}{status.models && ` · ${status.models}`}</span>
          {status.quantity && <span className="block">Quantity: {status.quantity}</span>}
          <span className="mt-3 block">We will follow up by email.</span>
        </p>
        <a href="/contact" className="text-link mt-3 underline">Start another inquiry</a>
      </div>
    );
  }

  return (
    <form
      action="/api/project-inquiry"
      method="post"
      onSubmit={submitInquiry}
      aria-labelledby="inquiry-title"
      className="mt-6 rounded-2xl border border-line bg-white p-4 sm:mt-8 sm:p-7"
    >
      <fieldset disabled={status.kind === "submitting"} className="min-w-0">
        {isPrivateLabelQuote && <input type="hidden" name="inquiryType" value={privateLabelQuoteType} />}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Full Name *
            <input name="fullName" required maxLength={inquiryFields.fullName.maxLength} autoComplete="name" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Work Email *
            <input name="email" type="email" required maxLength={inquiryFields.email.maxLength} autoComplete="email" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Company *
            <input name="company" required maxLength={inquiryFields.company.maxLength} autoComplete="organization" className={fieldClass} />
          </label>
          <label className={labelClass}>
            {isPrivateLabelQuote ? "Target Market *" : "Target Market"}
            <input name="market" required={isInquiryFieldRequired("market", isPrivateLabelQuote)} maxLength={inquiryFields.market.maxLength} placeholder="e.g. Germany" className={fieldClass} />
          </label>
          {isPrivateLabelQuote ? (
            <>
              <input type="hidden" name="category" value={selectedCategory} />
              <label className={labelClass}>
                Estimated First-Order Quantity *
                <input name="quantity" required={isInquiryFieldRequired("quantity", isPrivateLabelQuote)} maxLength={inquiryFields.quantity.maxLength} placeholder="e.g. 1,000 units" className={fieldClass} />
              </label>
            </>
          ) : (
            <label className={labelClass}>
              Product Category *
              <select name="category" required defaultValue={selectedCategory ?? ""} className={fieldClass} onChange={clearPreference}>
                <option value="">Select a product category</option>
                {productCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
          )}
          <label className={labelClass}>
            {isPrivateLabelQuote ? "Models of Interest (optional)" : "Models of Interest"}
            <input name="models" defaultValue={selectedInterest} maxLength={inquiryFields.models.maxLength} aria-describedby={isPrivateLabelQuote ? "quote-model-help" : undefined} className={fieldClass}
              onChange={(event) => {
                if (event.target.value.trim().toUpperCase() !== selectedInterest) clearPreference();
              }}
            />
            {isPrivateLabelQuote && <span id="quote-model-help" className="text-xs font-normal text-copy">Leave blank if you would like us to recommend a model.</span>}
          </label>
        </div>

        <label className={`${labelClass} mt-4`}>
          {studioDesignId ? "Design Details & Project Notes" : isPrivateLabelQuote ? "Project Notes (optional)" : "What Do You Need From Us? *"}
          {studioDesignId && (
            <span role="status" className="text-xs font-normal text-copy">
              {designReceived ? "Your 3D design details are included below. You can edit them before submitting."
                : "If your design is missing, use Copy configuration in the studio and paste it here."}
            </span>
          )}
          <textarea ref={notes} name="request" required={isInquiryFieldRequired("request", isPrivateLabelQuote)} rows={studioDesignId ? 9 : initialNotes.length > 70 ? 5 : 3} maxLength={inquiryFields.request.maxLength} defaultValue={initialNotes} placeholder={isPrivateLabelQuote ? "e.g. Bluetooth option, branded packaging or market documents." : "Quote, samples, specifications or another request."} className={fieldClass} />
        </label>

        <details className="group mt-4 border-y border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-brand-800 [&::-webkit-details-marker]:hidden">
            {isPrivateLabelQuote ? "Add timing or customization" : "Add quantity, timing or customization"}
            <span aria-hidden="true" className="size-2 shrink-0 -translate-y-0.5 rotate-45 border-r border-b border-current group-open:translate-y-0.5 group-open:rotate-225" />
          </summary>
          <div className="grid grid-cols-1 gap-4 pb-4 sm:grid-cols-2">
            {!isPrivateLabelQuote && (
              <label className={labelClass}>
                Expected Quantity
                <input name="quantity" maxLength={inquiryFields.quantity.maxLength} className={fieldClass} />
              </label>
            )}
            <label className={labelClass}>
              Target Ship Date
              <input name="shipDate" maxLength={inquiryFields.shipDate.maxLength} className={fieldClass} />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Customization Needs
              <textarea name="customization" rows={2} maxLength={inquiryFields.customization.maxLength} placeholder="e.g. device logo or branded packaging" className={fieldClass} />
            </label>
          </div>
        </details>

        <label hidden>
          Company website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>

        <button
          type="submit"
          disabled={!canSubmit}
          className="button-primary mt-5 w-full cursor-pointer disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {!canSubmit ? "Loading form..." : status.kind === "submitting" ? "Submitting..." : isQuote ? "Submit Quote Request" : "Submit Inquiry"}
        </button>
      </fieldset>

      <noscript>
        <p className="mt-4 text-sm text-copy">Enable JavaScript to submit this form.</p>
      </noscript>

      {status.kind === "error" && (
        <p ref={feedback} role="alert" tabIndex={-1} className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {status.message}
        </p>
      )}
    </form>
  );
}
