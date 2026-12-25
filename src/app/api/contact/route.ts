import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot anti-spam
}

interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_TO_EMAIL = "claudio.snaida18@gmail.com";

// Rate limit ligero en memoria por IP (5 envíos / 10 minutos)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ");
}

function sanitizeMessage(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  return `
    <div style="font-family: Arial, sans-serif; color: #0B1326; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #001C46;">Nuevo contacto desde Portafolio Web</h2>
      <p style="margin: 4px 0;"><strong>Nombre:</strong> ${escapeHtml(data.name)}</p>
      <p style="margin: 4px 0;"><strong>Correo:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin: 4px 0;"><strong>Asunto:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="border: none; border-top: 1px solid #d5dbe8; margin: 16px 0;" />
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(data.message)}</p>
    </div>
  `.trim();
}

async function sendViaResend(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Portafolio Claudio Espinoza <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[Portafolio] ${data.subject}`,
      html: buildEmailHtml(data),
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }

  return true;
}

async function sendViaSmtp(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return false;

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: data.email,
    subject: `[Portafolio] ${data.subject}`,
    text: `Nombre: ${data.name}\nCorreo: ${data.email}\nAsunto: ${data.subject}\n\n${data.message}`,
    html: buildEmailHtml(data),
  });

  return true;
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Has enviado demasiados mensajes en poco tiempo. Espera unos minutos e intenta nuevamente.",
        },
        { status: 429 },
      );
    }

    let body: ContactPayload;

    try {
      body = (await request.json()) as ContactPayload;
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "El cuerpo de la solicitud no es un JSON válido.",
        },
        { status: 400 },
      );
    }

    // Si un bot llena el campo honeypot, respondemos 200 silenciosamente sin enviar correo
    const honeypot = sanitizeText(body.website);
    if (honeypot.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message:
            "Mensaje recibido correctamente. Claudio responderá en menos de 24 horas hábiles.",
        },
        { status: 200 },
      );
    }

    const name = sanitizeText(body.name);
    const email = sanitizeText(body.email).toLowerCase();
    const subject = sanitizeText(body.subject);
    const message = sanitizeMessage(body.message);

    const errors: ValidationErrors = {};

    if (name.length < 2 || name.length > 120) {
      errors.name = "Ingresa tu nombre completo (entre 2 y 120 caracteres).";
    }

    if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
      errors.email = "Ingresa un correo electrónico válido.";
    }

    if (subject.length < 3 || subject.length > 160) {
      errors.subject = "Indica un asunto claro (mínimo 3 caracteres).";
    }

    if (message.length < 10 || message.length > 3000) {
      errors.message =
        "El mensaje debe tener entre 10 y 3,000 caracteres para darte una respuesta precisa.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Corrige los campos marcados antes de enviar.",
          errors,
        },
        { status: 400 },
      );
    }

    const payload = { name, email, subject, message };
    let deliveryChannel: "resend" | "smtp" | "local-log" = "local-log";

    if (process.env.RESEND_API_KEY) {
      await sendViaResend(payload);
      deliveryChannel = "resend";
    } else if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      await sendViaSmtp(payload);
      deliveryChannel = "smtp";
    }

    console.info("[api/contact] Mensaje procesado", {
      timestamp: new Date().toISOString(),
      deliveryChannel,
      name,
      email,
      subject,
      messageLength: message.length,
    });

    return NextResponse.json(
      {
        ok: true,
        deliveryChannel,
        message:
          "Mensaje recibido correctamente. Claudio responderá en menos de 24 horas hábiles.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[api/contact] Error procesando solicitud:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Ocurrió un error interno al procesar tu mensaje. Intenta nuevamente.",
      },
      { status: 500 },
    );
  }
}
