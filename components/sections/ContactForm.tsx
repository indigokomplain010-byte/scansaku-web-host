"use client";

import { AlertCircleIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
      className="mt-1.5 flex items-start gap-1.5 text-xs text-destructive"
    >
      <AlertCircleIcon
        className="mt-0.5 size-3.5 shrink-0"
        aria-hidden="true"
      />
      <span>{message}</span>
    </p>
  );
}

export function ContactForm({ locale, labels, formNote }: ContactFormProps) {
  const { scrollToTarget } = useSmoothScroll();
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
    "idle",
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
      locale,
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
            "(prefers-reduced-motion: reduce)",
          ).matches;
          scrollToTarget(el, { immediate: reducedMotion, offset: -100 });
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
    <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-4">
      <p className="rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-muted">
        {formNote}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="contact-name">
            {labels.name}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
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
            className="min-h-11 rounded-xl bg-background px-3.5 py-2.5"
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="contact-email">
            {labels.email}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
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
            className="min-h-11 rounded-xl bg-background px-3.5 py-2.5"
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="contact-category">{labels.category}</Label>
          <select
            id="contact-category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ContactCategory)}
            className="min-h-11 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <option value="question">{labels.categories.question}</option>
            <option value="suggestion">{labels.categories.suggestion}</option>
            <option value="bug">{labels.categories.bug}</option>
          </select>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="contact-subject">
            {labels.subject}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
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
            className="min-h-11 rounded-xl bg-background px-3.5 py-2.5"
          />
          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="contact-message">
            {labels.message}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <span className="text-xs text-muted tabular-nums">
            {message.length}/2000
          </span>
        </div>
        <Textarea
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
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className="rounded-xl bg-background px-3.5 py-2.5"
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button type="submit" className="h-auto min-h-11 px-5 py-3">
          {labels.submitEmail}
        </Button>

        {category === "bug" || actionLinks?.issue ? (
          <Button
            asChild
            variant="outline"
            className="h-auto min-h-11 px-5 py-3"
          >
            <a
              href={actionLinks?.issue ?? OFFICIAL_SITE_CONFIG.issuesUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {labels.submitIssue}
            </a>
          </Button>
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
            <Button asChild size="sm" className="min-h-9 px-3.5">
              <a
                href={actionLinks.gmail}
                target="_blank"
                rel="noopener noreferrer"
              >
                {locale === "id" ? "Buka di Gmail Web" : "Open in Gmail Web"}
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyDraft}
              className="min-h-9 px-3.5"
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
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="min-h-9 px-3.5 text-brand-ink"
            >
              <a href={actionLinks.mailto}>
                {locale === "id" ? "Coba Aplikasi Email" : "Try Mail App"}
              </a>
            </Button>
          </div>
        </output>
      ) : null}
    </form>
  );
}
