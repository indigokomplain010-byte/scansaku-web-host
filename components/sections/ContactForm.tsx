"use client";

import { useState, type FormEvent } from "react";
import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";
import type { Locale, SiteContent } from "@/lib/content/types";
import {
  buildContactMailtoUri,
  buildGitHubIssueUri,
  buildGmailComposeUri,
  formatContactDraftText,
  validateContactForm,
  type ContactCategory,
  type ContactFormErrors,
} from "@/lib/validation/contact";

interface ContactFormProps {
  locale: Locale;
  labels: SiteContent["contactPage"]["formLabels"];
  formNote: string;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 dark:text-red-400"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
      <span>{message}</span>
    </p>
  );
}

export function ContactForm({ locale, labels, formNote }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<ContactCategory>("question");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const clearFieldError = (field: keyof ContactFormErrors) => {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const [actionLinks, setActionLinks] = useState<{
    mailto: string;
    gmail: string;
    draftText: string;
    issue?: string;
  } | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );

  const handleCopyDraft = async () => {
    if (!actionLinks) return;
    try {
      await navigator.clipboard.writeText(actionLinks.draftText);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(
      { name, email, category, subject, message },
      locale
    );

    if (!result.valid) {
      setErrors(result.errors);
      setActionLinks(null);
      setCopyStatus("idle");

      // Gulir dan fokuskan ke input pertama yang error agar pesan kesalahannya terlihat
      const fieldOrder: (keyof ContactFormErrors)[] = [
        "name",
        "email",
        "category",
        "subject",
        "message",
      ];
      const firstErrorField = fieldOrder.find((field) => result.errors[field]);
      if (firstErrorField) {
        const el = document.getElementById(`contact-${firstErrorField}`);
        if (el) {
          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          el.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "center",
          });
          el.focus({ preventScroll: true });
        }
      }
      return;
    }

    setErrors({});
    setCopyStatus("idle");
    const mailto = buildContactMailtoUri(result.sanitized);
    const gmail = buildGmailComposeUri(result.sanitized);
    const draftText = formatContactDraftText(result.sanitized);
    const issue =
      result.sanitized.category === "bug"
        ? buildGitHubIssueUri(result.sanitized)
        : undefined;

    setActionLinks({ mailto, gmail, draftText, issue });

    // Gunakan klik anchor terprogram agar handler protokol mailto ditangani lebih stabil di Chromium
    const trigger = document.createElement("a");
    trigger.href = mailto;
    trigger.click();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-muted">
        {formNote}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-foreground"
          >
            {labels.name}{" "}
            <span aria-hidden="true" className="text-red-600 dark:text-red-400">
              *
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            aria-required="true"
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-foreground"
          >
            {labels.email}{" "}
            <span aria-hidden="true" className="text-red-600 dark:text-red-400">
              *
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            aria-required="true"
            autoComplete="email"
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-category"
            className="block text-sm font-medium text-foreground"
          >
            {labels.category}
          </label>
          <select
            id="contact-category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ContactCategory)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <option value="question">{labels.categories.question}</option>
            <option value="suggestion">{labels.categories.suggestion}</option>
            <option value="bug">{labels.categories.bug}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-foreground"
          >
            {labels.subject}{" "}
            <span aria-hidden="true" className="text-red-600 dark:text-red-400">
              *
            </span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            aria-required="true"
            maxLength={120}
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              clearFieldError("subject");
            }}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-foreground"
          >
            {labels.message}{" "}
            <span aria-hidden="true" className="text-red-600 dark:text-red-400">
              *
            </span>
          </label>
          <span className="text-xs tabular-nums text-muted">
            {message.length}/2000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-required="true"
          maxLength={2000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {labels.submitEmail}
        </button>

        {actionLinks?.issue ? (
          <a
            href={actionLinks.issue}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground hover:bg-surface"
          >
            {labels.submitIssue}
          </a>
        ) : null}
      </div>

      {actionLinks ? (
        <output
          aria-live="polite"
          className="block space-y-3 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted"
        >
          <p>
            {locale === "id"
              ? `Draf email untuk ${OFFICIAL_SITE_CONFIG.supportEmail} sudah disiapkan. Jika browser desktop tidak membuka aplikasi email otomatis, pilih salah satu cara berikut:`
              : `Your email draft for ${OFFICIAL_SITE_CONFIG.supportEmail} is ready. If your desktop browser did not open a mail app automatically, choose one of the options below:`}
          </p>

          <div className="flex flex-wrap gap-2">
            <a
              href={actionLinks.gmail}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {locale === "id" ? "Buka di Gmail Web" : "Open in Gmail Web"}
            </a>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {copyStatus === "copied"
                ? locale === "id"
                  ? "Draf Tersalin"
                  : "Draft Copied"
                : copyStatus === "error"
                  ? locale === "id"
                    ? "Gagal Menyalin"
                    : "Copy Failed"
                  : locale === "id"
                    ? "Salin Draf Pesan"
                    : "Copy Email Draft"}
            </button>

            <a
              href={actionLinks.mailto}
              className="inline-flex min-h-[36px] items-center rounded-lg border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {locale === "id" ? "Coba Aplikasi Email" : "Try Mail App"}
            </a>
          </div>
        </output>
      ) : null}
    </form>
  );
}
