"use client";

import { useState, type FormEvent } from "react";
import type { Locale, SiteContent } from "@/lib/content/types";
import {
  buildContactMailtoUri,
  buildGitHubIssueUri,
  validateContactForm,
  type ContactCategory,
  type ContactFormErrors,
} from "@/lib/validation/contact";

interface ContactFormProps {
  locale: Locale;
  labels: SiteContent["contactPage"]["formLabels"];
  formNote: string;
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
    issue?: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(
      { name, email, category, subject, message },
      locale
    );

    if (!result.valid) {
      setErrors(result.errors);
      setActionLinks(null);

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
    const mailto = buildContactMailtoUri(result.sanitized);
    const issue =
      result.sanitized.category === "bug"
        ? buildGitHubIssueUri(result.sanitized)
        : undefined;

    setActionLinks({ mailto, issue });
    window.location.href = mailto;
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
            {labels.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              className="mt-1 text-xs text-red-600 dark:text-red-400"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-foreground"
          >
            {labels.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              className="mt-1 text-xs text-red-600 dark:text-red-400"
            >
              {errors.email}
            </p>
          ) : null}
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
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none"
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
            {labels.subject}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={120}
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              clearFieldError("subject");
            }}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none"
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              className="mt-1 text-xs text-red-600 dark:text-red-400"
            >
              {errors.subject}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-foreground"
          >
            {labels.message}
          </label>
          <span className="text-xs text-muted">{message.length}/2000</span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1 text-xs text-red-600 dark:text-red-400"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {labels.submitEmail}
        </button>

        {actionLinks?.issue ? (
          <a
            href={actionLinks.issue}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground hover:bg-surface"
          >
            {labels.submitIssue}
          </a>
        ) : null}
      </div>

      {actionLinks ? (
        <p className="rounded-xl border border-border bg-surface p-3 text-xs leading-relaxed text-muted">
          {locale === "id"
            ? "Draf email telah disiapkan. Jika aplikasi email tidak terbuka otomatis, "
            : "Your email draft is ready. If your mail app did not open automatically, "}
          <a
            href={actionLinks.mailto}
            className="font-semibold text-brand-ink hover:underline"
          >
            {locale === "id" ? "klik di sini untuk membuka draf email" : "click here to open the email draft"}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
