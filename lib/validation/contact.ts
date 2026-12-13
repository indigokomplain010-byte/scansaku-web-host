import type { Locale } from "@/lib/content/types";
import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";

export type ContactCategory = "question" | "suggestion" | "bug";

export interface ContactFormInput {
  name: string;
  email: string;
  category: ContactCategory;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Hapus karakter kontrol agar aman pada URI mailto dan parameter URL
export function sanitizeSingleLine(value: string): string {
  let out = "";
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    out += code <= 0x1f || code === 0x7f ? " " : value[i];
  }
  return out.trim();
}

export function sanitizeMultiline(value: string): string {
  let out = "";
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 0x09 || code === 0x0a || code === 0x0d || (code > 0x1f && code !== 0x7f)) {
      out += value[i];
    }
  }
  return out.trim();
}

export function validateContactForm(
  raw: ContactFormInput,
  locale: Locale
): { valid: boolean; errors: ContactFormErrors; sanitized: ContactFormInput } {
  const sanitized: ContactFormInput = {
    name: sanitizeSingleLine(raw.name),
    email: sanitizeSingleLine(raw.email),
    category: raw.category,
    subject: sanitizeSingleLine(raw.subject),
    message: sanitizeMultiline(raw.message),
  };

  const errors: ContactFormErrors = {};
  const isId = locale === "id";

  if (sanitized.name.length < 2 || sanitized.name.length > 80) {
    errors.name = isId
      ? "Nama harus antara 2 hingga 80 karakter."
      : "Name must be between 2 and 80 characters.";
  }

  if (
    sanitized.email.length === 0 ||
    sanitized.email.length > 120 ||
    !EMAIL_REGEX.test(sanitized.email)
  ) {
    errors.email = isId
      ? "Masukkan alamat email yang valid (maksimal 120 karakter)."
      : "Enter a valid email address (max 120 characters).";
  }

  if (!["question", "suggestion", "bug"].includes(sanitized.category)) {
    errors.category = isId ? "Pilih topik yang valid." : "Select a valid topic.";
  }

  if (sanitized.subject.length < 3 || sanitized.subject.length > 120) {
    errors.subject = isId
      ? "Subjek harus antara 3 hingga 120 karakter."
      : "Subject must be between 3 and 120 characters.";
  }

  if (sanitized.message.length < 10 || sanitized.message.length > 2000) {
    errors.message = isId
      ? "Pesan harus antara 10 hingga 2000 karakter."
      : "Message must be between 10 and 2000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

// Batas aman panjang URI mailto agar tidak ditolak handler protokol Chrome/Edge di Windows
const MAX_MAILTO_URI_LENGTH = 1850;

function formatContactSubject(input: ContactFormInput): string {
  return `[ScanSaku - ${input.category}] ${input.subject}`;
}

function formatContactBody(input: ContactFormInput): string {
  return [
    `Name: ${input.name}`,
    `Reply Email: ${input.email}`,
    `Topic: ${input.category}`,
    "",
    input.message,
  ].join("\n");
}

function fitEncodedBody(prefixLength: number, body: string, maxLength: number): string {
  const safeBody =
    typeof body.toWellFormed === "function" ? body.toWellFormed() : body;
  const fullEncoded = encodeURIComponent(safeBody);
  if (prefixLength + fullEncoded.length <= maxLength) {
    return fullEncoded;
  }

  // Gunakan code points Unicode agar pemotongan tidak memecah pasangan surrogate emoji maupun urutan %XX
  const codePoints = Array.from(safeBody);
  const suffix = "...";
  let low = 0;
  let high = codePoints.length;
  let best = "";

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = `${codePoints.slice(0, mid).join("").trimEnd()}${suffix}`;
    const encoded = encodeURIComponent(candidate);
    if (prefixLength + encoded.length <= maxLength) {
      best = encoded;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return best || encodeURIComponent(suffix);
}

export function buildContactMailtoUri(input: ContactFormInput): string {
  const subject = formatContactSubject(input);
  const body = formatContactBody(input);
  const prefix = `mailto:${OFFICIAL_SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
    subject
  )}&body=`;

  return `${prefix}${fitEncodedBody(prefix.length, body, MAX_MAILTO_URI_LENGTH)}`;
}

export function buildGmailComposeUri(input: ContactFormInput): string {
  const subject = formatContactSubject(input);
  const body = formatContactBody(input);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    OFFICIAL_SITE_CONFIG.supportEmail
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatContactDraftText(input: ContactFormInput): string {
  return [
    `To: ${OFFICIAL_SITE_CONFIG.supportEmail}`,
    `Subject: ${formatContactSubject(input)}`,
    "",
    formatContactBody(input),
  ].join("\n");
}

export function buildGitHubIssueUri(input: ContactFormInput): string {
  const title = `[Bug/Feedback] ${input.subject}`;
  const body = [
    `**Reporter**: ${input.name}`,
    `**Category**: ${input.category}`,
    "",
    input.message,
  ].join("\n");

  return `${OFFICIAL_SITE_CONFIG.newIssueUrl}?title=${encodeURIComponent(
    title
  )}&body=${encodeURIComponent(body)}`;
}
