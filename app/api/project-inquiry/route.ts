import { companyProfile } from "@/data/companyProfile";
import { clinicalThermometersCategory } from "@/data/productInquiries";
import { inquiryFields, isInquiryFieldRequired, privateLabelQuoteType, productCategories, pulseOximeterCategory } from "../../contact/inquiry-fields";

const maxBodyBytes = 32 * 1024;
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/u;
const submissionIdPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

async function readInquiryBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder();
  let text = "";
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }

  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  const invalid = () => Response.json(
    { ok: false, message: "Please check the required fields and try again." },
    { status: 400 },
  );
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return invalid();
  }

  const body = await readInquiryBody(request).catch(() => null);
  if (!body || typeof body !== "object") return invalid();

  const values = body as Record<string, unknown>;
  const { submissionId, inquiryType } = values;
  if (typeof submissionId !== "string" || !submissionIdPattern.test(submissionId) || values.website) {
    return invalid();
  }

  const isPrivateLabelQuote = inquiryType === privateLabelQuoteType;
  if (inquiryType !== undefined && !isPrivateLabelQuote) return invalid();

  const lines: string[] = isPrivateLabelQuote ? ["Request Type:\nPrivate-label pulse oximeter quote"] : [];
  let replyTo = "";
  for (const key of Object.keys(inquiryFields) as (keyof typeof inquiryFields)[]) {
    const field = inquiryFields[key];
    const raw = values[key];
    if (raw !== undefined && typeof raw !== "string") return invalid();
    const trimmed = raw?.trim() ?? "";
    const value = key === "category" && trimmed === "Wearable Temperature Devices"
      ? clinicalThermometersCategory
      : trimmed;
    if (value.length > field.maxLength || (isInquiryFieldRequired(key, isPrivateLabelQuote) && !value)) return invalid();
    if (!value) continue;

    if (key === "category" && (!productCategories.includes(value) || (isPrivateLabelQuote && value !== pulseOximeterCategory))) return invalid();
    if (key === "email") {
      if (!emailPattern.test(value)) return invalid();
      replyTo = value;
    }

    lines.push(`${field.label}:\n${value}`);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json(
      { ok: false, message: "The inquiry form is temporarily unavailable. Your details are still here. Please try again later." },
      { status: 503 },
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `yimilife-inquiry/${submissionId}`,
    },
    body: JSON.stringify({
      from,
      to: [companyProfile.email],
      reply_to: replyTo,
      subject: isPrivateLabelQuote ? "New YimiLife private-label pulse oximeter quote request" : "New inquiry from the YimiLife website",
      text: lines.join("\n\n"),
    }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  const result = await response?.json().catch(() => null);
  if (!response?.ok || typeof result?.id !== "string") {
    console.error("Inquiry email was not confirmed", { status: response?.status ?? "network error" });
    return Response.json(
      { ok: false, message: "We could not confirm your submission. Your details are still here. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
