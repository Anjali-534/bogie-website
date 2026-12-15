import { NextResponse } from "next/server";
import tls from "node:tls";
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits, "+", spaces and dashes only.
const PHONE_REGEX = /^[0-9+\- ]+$/;

const ALLOWED_RECIPIENTS = ["bogielogistics@gmail.com", "careers@bogie.in"] as const;
const DEFAULT_RECIPIENT = ALLOWED_RECIPIENTS[0];

const MAX_BODY_BYTES = 10 * 1024;
const MAX_LENGTH = { name: 100, email: 254, phone: 20, message: 2000 } as const;

// Name of the hidden honeypot input in app/components/Contact.tsx.
const HONEYPOT_FIELD = "website";

/** Reads the body as text, giving up as soon as it exceeds `limit` bytes. */
async function readBodyCapped(request: Request, limit: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > limit) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

/** Trimmed string value, or "" for anything that isn't a string. */
function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Removes line breaks so a value can't inject extra email headers. */
function oneLine(value: string): string {
  return value.replace(/[\r\n\u0085\u2028\u2029]+/g, " ").trim();
}

/**
 * Connects to Gmail by hostname. Left to itself, nodemailer 10 resolves the
 * host and connects to the IP address, which fails in the Cloudflare Workers
 * runtime ("cannot connect to the specified address").
 */
const gmailSocket: SMTPTransport.Options["getSocket"] = (_options, callback) => {
  const host = "smtp.gmail.com";
  const socket = tls.connect({ host, port: 465, servername: host }, () => {
    socket.off("error", onError);
    callback(null, { connection: socket, secured: true });
  });
  const onError = (err: Error) => callback(err, false);
  socket.once("error", onError);
};

function badRequest(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function POST(request: Request) {
  const raw = await readBodyCapped(request, MAX_BODY_BYTES);
  if (raw === null) {
    return badRequest("Request is too large.", 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("not an object");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return badRequest("Invalid request body.");
  }

  // Honeypot: real users never see this field. Pretend success, send nothing.
  if (str(body[HONEYPOT_FIELD])) {
    return NextResponse.json({ success: true });
  }

  const name = oneLine(str(body.name));
  const email = str(body.email);
  const message = str(body.message);
  const phone = str(body.phone);
  const recipient = ALLOWED_RECIPIENTS.includes(
    body.recipient as (typeof ALLOWED_RECIPIENTS)[number]
  )
    ? (body.recipient as (typeof ALLOWED_RECIPIENTS)[number])
    : DEFAULT_RECIPIENT;

  if (!name || !email || !message) {
    return badRequest("Name, email, and message are required.");
  }

  if (name.length > MAX_LENGTH.name) {
    return badRequest(`Name must be ${MAX_LENGTH.name} characters or fewer.`);
  }
  if (email.length > MAX_LENGTH.email) {
    return badRequest(`Email must be ${MAX_LENGTH.email} characters or fewer.`);
  }
  if (message.length > MAX_LENGTH.message) {
    return badRequest(`Message must be ${MAX_LENGTH.message} characters or fewer.`);
  }
  if (phone.length > MAX_LENGTH.phone) {
    return badRequest(`Phone must be ${MAX_LENGTH.phone} characters or fewer.`);
  }

  // The regex rejects any whitespace, so a valid email can't carry line breaks.
  if (!EMAIL_REGEX.test(email)) {
    return badRequest("Please provide a valid email address.");
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    return badRequest("Please provide a valid phone number.");
  }

  const user = process.env.CONTACT_EMAIL_USER;
  const pass = process.env.CONTACT_EMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.error("Missing CONTACT_EMAIL_USER or CONTACT_EMAIL_APP_PASSWORD env vars.");
    return NextResponse.json(
      { success: false, error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    getSocket: gmailSocket,
  });

  try {
    await transporter.sendMail({
      from: user,
      to: recipient,
      replyTo: oneLine(email),
      subject: oneLine(
        recipient === "careers@bogie.in"
          ? `New internship application from ${name}`
          : `New contact form message from ${name}`
      ),
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
