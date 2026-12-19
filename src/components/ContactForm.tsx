"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { messageForSubmitError } from "@/lib/errors";
import { dictionary, fill, type Locale } from "@/lib/i18n";
import { isValidEmail, isValidPhone, normalizePhone } from "@/lib/phone";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type ErrorKey = "name" | "phone" | "email" | "subject" | "message" | "contactChannel";

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required ? (
          <span className="req" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children(describedBy)}
      {hint ? (
        <p className="hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function payloadOk(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  return (data as { ok?: unknown }).ok === true;
}

export function ContactForm({ locale, product }: { locale: Locale; product?: string }) {
  const copy = dictionary[locale];
  const formCopy = copy.form;
  const configured = isSupabaseConfigured();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(() =>
    product ? fill(copy.contactPage.productNote, { product }).slice(0, 160) : "",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(): Partial<Record<ErrorKey, string>> {
    const next: Partial<Record<ErrorKey, string>> = {};
    if (name.trim().length < 2 || name.trim().length > 120) next.name = formCopy.errors.name;
    const hasPhone = phone.trim().length > 0;
    const hasEmail = email.trim().length > 0;
    if (hasPhone && !isValidPhone(phone)) next.phone = formCopy.errors.phone;
    if (hasEmail && !isValidEmail(email)) next.email = formCopy.errors.email;
    if (!hasPhone && !hasEmail) next.contactChannel = formCopy.errors.contactChannel;
    if (subject.trim().length < 2 || subject.trim().length > 160) next.subject = formCopy.errors.subject;
    if (message.trim().length < 10 || message.trim().length > 2000) next.message = formCopy.errors.message;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    const firstError = (Object.keys(nextErrors) as ErrorKey[])[0];
    if (firstError) {
      const fieldIds: Record<ErrorKey, string> = {
        name: "contact-name",
        phone: "contact-phone",
        email: "contact-email",
        subject: "contact-subject",
        message: "contact-message",
        contactChannel: "contact-phone",
      };
      document.getElementById(fieldIds[firstError])?.focus();
      return;
    }
    if (!configured) {
      setFormError(formCopy.notConfigured);
      return;
    }
    const supabase = getSupabase();
    if (!supabase) {
      setFormError(formCopy.notConfigured);
      return;
    }
    setPending(true);
    try {
      const { data, error } = await supabase.rpc("submit_contact_message", {
        name: name.trim(),
        phone: phone.trim() ? normalizePhone(phone) : null,
        email: email.trim() || null,
        subject: subject.trim(),
        message: message.trim(),
      });
      if (error) {
        setFormError(messageForSubmitError(error.message, formCopy));
        return;
      }
      if (!payloadOk(data)) {
        setFormError(formCopy.genericError);
        return;
      }
      setSent(true);
    } catch {
      setFormError(formCopy.genericError);
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  if (sent) {
    return (
      <div className="form-card">
        <div className="success" role="status" tabIndex={-1} ref={successRef} data-testid="contact-result">
          <h2>{formCopy.successContactTitle}</h2>
          <p>{formCopy.successContactBody}</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setSent(false);
              setMessage("");
              setFormError(null);
            }}
          >
            {formCopy.anotherMessage}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      {product ? <p className="notice">{fill(copy.contactPage.productNote, { product })}</p> : null}
      {configured ? null : <p className="notice">{formCopy.notConfiguredNotice}</p>}
      <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-busy={pending}>
        <p className="legend">{formCopy.requiredLegend}</p>
        {formError ? (
          <p className="field-error" role="alert">
            {formError}
          </p>
        ) : null}
        <Field id="contact-name" label={formCopy.name} required error={errors.name}>
          {(describedBy) => (
            <input
              id="contact-name"
              className="input"
              name="name"
              autoComplete="name"
              maxLength={120}
              value={name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy}
              onChange={(event) => setName(event.target.value)}
              required
            />
          )}
        </Field>
        <Field
          id="contact-phone"
          label={formCopy.phone}
          hint={formCopy.contactChannelHint}
          error={errors.phone ?? errors.contactChannel}
        >
          {(describedBy) => (
            <input
              id="contact-phone"
              className="input ltr"
              name="tel"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              maxLength={24}
              value={phone}
              aria-invalid={Boolean(errors.phone || errors.contactChannel)}
              aria-describedby={describedBy}
              onChange={(event) => setPhone(event.target.value)}
            />
          )}
        </Field>
        <Field id="contact-email" label={formCopy.email} error={errors.email}>
          {(describedBy) => (
            <input
              id="contact-email"
              className="input ltr"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              dir="ltr"
              maxLength={160}
              placeholder="name@example.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy}
              onChange={(event) => setEmail(event.target.value)}
            />
          )}
        </Field>
        <Field id="contact-subject" label={formCopy.subject} required error={errors.subject}>
          {(describedBy) => (
            <input
              id="contact-subject"
              className="input"
              name="subject"
              maxLength={160}
              value={subject}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={describedBy}
              onChange={(event) => setSubject(event.target.value)}
              required
            />
          )}
        </Field>
        <Field id="contact-message" label={formCopy.message} required error={errors.message}>
          {(describedBy) => (
            <textarea
              id="contact-message"
              className="input"
              name="message"
              maxLength={2000}
              value={message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          )}
        </Field>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? formCopy.sending : formCopy.submitContact}
        </button>
      </form>
    </div>
  );
}
