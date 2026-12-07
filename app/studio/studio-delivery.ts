import { isIP } from "node:net";
import { enquiryLimits, isValidEnquiryPhone, makeEnquiry, occasions, styles, type EnquiryFields } from "./enquiry-fields";
import { studioContact } from "./studio-contact";

const maxBodyBytes = 8192;
const rateWindowMs = 10 * 60 * 1000;
const maxPerClient = 5;
const maxPerInstance = 30;
const maxTrackedClients = 256;
const emailPattern = /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/;
const requestIdPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const controlCharacters = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

type Window = { count: number; until: number };

const windows = new Map<string, Window>();
let instanceWindow: Window | undefined;

function deliverySettings() {
  const key = process.env.OCCAZN_ENQUIRY_RESEND_KEY?.trim();
  const from = process.env.OCCAZN_ENQUIRY_FROM?.trim();
  if (!key || !/^re_[a-z0-9_-]+$/i.test(key) || !from || !emailPattern.test(from)) return;
  return { key, from };
}

export function isStudioDeliveryConfigured() {
  return Boolean(deliverySettings());
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  return origin === new URL(request.url).origin && (!fetchSite || fetchSite === "same-origin");
}

async function readJson(request: Request): Promise<unknown> {
  const contentLength = request.headers.get("content-length");
  if ((contentLength && Number(contentLength) > maxBodyBytes) || !request.body) throw new RangeError();

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let byteCount = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      byteCount += value.byteLength;
      if (byteCount > maxBodyBytes) {
        await reader.cancel();
        throw new RangeError();
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function parseFields(payload: Record<string, unknown>): EnquiryFields | undefined {
  const fields = {} as EnquiryFields;
  for (const key of Object.keys(enquiryLimits) as (keyof EnquiryFields)[]) {
    const value = payload[key];
    if (typeof value !== "string" || value.length > enquiryLimits[key] || controlCharacters.test(value)) return;
    if (key !== "details" && /[\r\n\t]/.test(value)) return;
    fields[key] = value.trim();
  }

  const { name, occasion, eventDate, style, email, whatsapp } = fields;
  if (!name || !occasions.includes(occasion) || (style && !styles.includes(style))) return;
  if (eventDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || eventDate < "1900-01-01") return;
    const parsed = new Date(eventDate);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== eventDate) return;
  }
  if ((!email && !whatsapp) || (email && !emailPattern.test(email)) || (whatsapp && !isValidEnquiryPhone(whatsapp))) return;
  return fields;
}

function canSend(request: Request) {
  // Vercel supplies its own forwarded address. Ignore caller-controlled X-Forwarded-For.
  const forwarded = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  const client = forwarded && isIP(forwarded) ? forwarded : "unknown";
  const now = Date.now();
  if (!instanceWindow || instanceWindow.until <= now) {
    instanceWindow = { count: 0, until: now + rateWindowMs };
  }
  if (instanceWindow.count >= maxPerInstance) return false;

  for (const [key, window] of windows) {
    if (window.until <= now) windows.delete(key);
  }
  const window = windows.get(client) ?? { count: 0, until: now + rateWindowMs };
  if (window.count >= maxPerClient || (!windows.has(client) && windows.size >= maxTrackedClients)) return false;
  windows.set(client, { count: window.count + 1, until: window.until });
  instanceWindow.count += 1;
  return true;
}

function result(status: number, code: string) {
  return Response.json({ code }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function handleStudioEnquiry(request: Request) {
  if (!sameOrigin(request)) return result(403, "invalid-origin");
  const settings = deliverySettings();
  if (!settings) return result(503, "unavailable");
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return result(415, "invalid-content-type");
  }

  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return error instanceof RangeError ? result(413, "too-large") : result(400, "invalid");
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return result(400, "invalid");
  const payload = body as Record<string, unknown>;
  if (typeof payload.website !== "string") return result(400, "invalid");
  if (payload.website.trim()) return result(200, "sent");

  const fields = parseFields(payload);
  if (!fields || typeof payload.requestId !== "string" || !requestIdPattern.test(payload.requestId)) {
    return result(400, "invalid");
  }
  if (!canSend(request)) return result(429, "rate-limited");

  const { subject, message } = makeEnquiry(fields);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + settings.key,
        "Content-Type": "application/json",
        "User-Agent": "Occazn-Studio-Enquiry/1.0",
        "Idempotency-Key": "studio-enquiry/" + payload.requestId,
      },
      body: JSON.stringify({
        from: settings.from,
        to: [studioContact.email],
        subject,
        text: message,
        ...(fields.email ? { reply_to: fields.email } : {}),
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return result(200, "sent");
    return response.status === 429 ? result(429, "rate-limited") : result(502, "delivery-failed");
  } catch {
    return result(502, "delivery-failed");
  }
}
