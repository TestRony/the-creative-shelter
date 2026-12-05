import { NextResponse } from "next/server";
import {
  contactLimits,
  formatContactMessage,
  normaliseContactFields,
  validateContact,
} from "../../../components/contact/contact-data";
import { canSendContact } from "./rate-limit";

export const runtime = "nodejs";

const unavailable = "The contact form is temporarily unavailable. You can open an email draft below.";
const rejected = "We couldn’t send this message. Please try again or open an email draft below.";

async function readContactBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > contactLimits.body) {
    throw new RangeError("Contact request too large");
  }

  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      size += value.byteLength;
      if (size > contactLimits.body) {
        await reader.cancel();
        throw new RangeError("Contact request too large");
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim();
  if (contentType !== "application/json" || request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ message: rejected }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await readContactBody(request);
  } catch (error) {
    const isLarge = error instanceof RangeError;
    const message = isLarge ? "That message is too large. Please shorten it and try again." : rejected;
    return NextResponse.json({ message }, { status: isLarge ? 413 : 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ message: rejected }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  if (data.website) return NextResponse.json({ message: rejected }, { status: 400 });

  const fields = normaliseContactFields(data);
  const errors = validateContact(fields);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Check the highlighted fields and try again.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ message: unavailable }, { status: 503 });
  }

  try {
    if (!await canSendContact(request)) {
      return NextResponse.json({ message: "Too many attempts came from this connection. Wait a few minutes or open an email draft below." }, {
        status: 429,
        headers: { "Retry-After": "600" },
      });
    }
  } catch {
    return NextResponse.json({ message: unavailable }, { status: 503 });
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
  if (typeof data.requestId === "string" && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(data.requestId)) {
    headers["Idempotency-Key"] = `shelter-contact/${data.requestId}`;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: fields.email,
        subject: `Shelter inquiry · ${fields.project}`,
        text: formatContactMessage(fields),
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!response.ok) return NextResponse.json({ message: rejected }, { status: 502 });

    const delivery = await response.json() as { id?: string };
    if (typeof delivery.id !== "string" || !delivery.id) {
      return NextResponse.json({ message: rejected }, { status: 502 });
    }

    return NextResponse.json({ sent: true });
  } catch {
    return NextResponse.json({ message: rejected }, { status: 502 });
  }
}
