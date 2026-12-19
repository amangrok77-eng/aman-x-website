"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ISSUE_KEYS, REQUEST_SERVICE_KEYS, type IssueType, type ServiceType } from "@/lib/constants";
import { messageForSubmitError, readSubmitPayload } from "@/lib/errors";
import { dictionary, type Locale } from "@/lib/i18n";
import { isValidEmail, isValidPhone, normalizePhone } from "@/lib/phone";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type ErrorKey = "name" | "phone" | "email" | "issue" | "description" | "area" | "preferredTime" | "location";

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

export function RequestForm({
  locale,
  initialService,
}: {
  locale: Locale;
  initialService: ServiceType;
}) {
  const copy = dictionary[locale];
  const formCopy = copy.form;
  const configured = isSupabaseConfigured();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState<ServiceType>(initialService);
  const [issueType, setIssueType] = useState<IssueType | "">(
    initialService === "technical_support" ? "internet_network" : "",
  );
  const [description, setDescription] = useState("");
  const [area, setArea] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [locationNote, setLocationNote] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ referenceCode: string; status: "assigned" | "new" } | null>(null);

  function changeService(next: ServiceType) {
    setServiceType(next);
    setIssueType((current) => {
      if (next === "technical_support" && current === "") return "internet_network";
      return current;
    });
  }

  function validate(): Partial<Record<ErrorKey, string>> {
    const next: Partial<Record<ErrorKey, string>> = {};
    const cleanName = name.trim();
    if (cleanName.length < 2 || cleanName.length > 120) next.name = formCopy.errors.name;
    if (!isValidPhone(phone)) next.phone = formCopy.errors.phone;
    if (email.trim() && !isValidEmail(email)) next.email = formCopy.errors.email;
    if (serviceType === "technical_support" && !issueType) next.issue = formCopy.errors.issue;
    const cleanDescription = description.trim();
    if (cleanDescription.length < 10 || cleanDescription.length > 2000) {
      next.description = formCopy.errors.description;
    }
    const cleanArea = area.trim();
    if (cleanArea.length < 2 || cleanArea.length > 160) next.area = formCopy.errors.area;
    if (preferredTime.trim().length > 160) next.preferredTime = formCopy.errors.preferredTime;
    if (locationNote.trim().length > 300) next.location = formCopy.errors.location;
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
        name: "request-name",
        phone: "request-phone",
        email: "request-email",
        issue: "request-issue",
        description: "request-description",
        area: "request-area",
        preferredTime: "request-time",
        location: "request-location",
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
      const { data, error } = await supabase.rpc("submit_service_request", {
        customer_name: name.trim(),
        phone: normalizePhone(phone),
        email: email.trim() || null,
        service_type: serviceType,
        issue_type: issueType || null,
        description: description.trim(),
        area: area.trim(),
        preferred_time: preferredTime.trim() || null,
        location_note: locationNote.trim() || null,
      });
      if (error) {
        setFormError(messageForSubmitError(error.message, formCopy));
        return;
      }
      const payload = readSubmitPayload(data);
      if (!payload) {
        setFormError(formCopy.genericError);
        return;
      }
      setResult(payload);
    } catch {
      setFormError(formCopy.genericError);
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (result) successRef.current?.focus();
  }, [result]);

  function another() {
    setResult(null);
    setFormError(null);
    setErrors({});
    setDescription("");
    setArea("");
    setPreferredTime("");
    setLocationNote("");
    setIssueType(serviceType === "technical_support" ? "internet_network" : "");
  }

  if (result) {
    return (
      <div className="form-card">
        <div className="success" role="status" tabIndex={-1} ref={successRef} data-testid="request-result">
          <h2>{formCopy.successRequestTitle}</h2>
          <p>{formCopy.referenceLabel}</p>
          <p className="ref" dir="ltr" lang="en">
            {result.referenceCode}
          </p>
          <p>{result.status === "assigned" ? formCopy.statusAssigned : formCopy.statusWaiting}</p>
          <button type="button" className="btn btn-ghost" onClick={another}>
            {formCopy.anotherRequest}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      {configured ? null : <p className="notice">{formCopy.notConfiguredNotice}</p>}
      <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-busy={pending}>
        <p className="legend">{formCopy.requiredLegend}</p>
        {formError ? (
          <p className="field-error" role="alert">
            {formError}
          </p>
        ) : null}
        <Field id="request-name" label={formCopy.name} required error={errors.name}>
          {(describedBy) => (
            <input
              id="request-name"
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
        <Field id="request-phone" label={formCopy.phone} required error={errors.phone}>
          {(describedBy) => (
            <input
              id="request-phone"
              className="input ltr"
              name="tel"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              maxLength={24}
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          )}
        </Field>
        <Field
          id="request-email"
          label={`${formCopy.email} (${formCopy.emailOptional})`}
          error={errors.email}
        >
          {(describedBy) => (
            <input
              id="request-email"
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
        <Field id="request-service" label={formCopy.serviceType} required>
          {(describedBy) => (
            <select
              id="request-service"
              className="input"
              name="service"
              value={serviceType}
              aria-describedby={describedBy}
              onChange={(event) => changeService(event.target.value as ServiceType)}
              required
            >
              {REQUEST_SERVICE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {copy.serviceDetails[key].title}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field
          id="request-issue"
          label={formCopy.issueType}
          required={serviceType === "technical_support"}
          hint={formCopy.issueHint}
          error={errors.issue}
        >
          {(describedBy) => (
            <select
              id="request-issue"
              className="input"
              name="issue"
              value={issueType}
              aria-invalid={Boolean(errors.issue)}
              aria-describedby={describedBy}
              onChange={(event) => setIssueType(event.target.value as IssueType | "")}
              required={serviceType === "technical_support"}
            >
              <option value="">{formCopy.unspecified}</option>
              {ISSUE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {copy.issues[key]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field
          id="request-description"
          label={formCopy.description}
          required
          error={errors.description}
        >
          {(describedBy) => (
            <textarea
              id="request-description"
              className="input"
              name="description"
              maxLength={2000}
              placeholder={formCopy.descriptionPlaceholder}
              value={description}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={describedBy}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          )}
        </Field>
        <Field id="request-area" label={formCopy.area} required hint={formCopy.areaHint} error={errors.area}>
          {(describedBy) => (
            <input
              id="request-area"
              className="input"
              name="area"
              autoComplete="address-level2"
              maxLength={160}
              placeholder={formCopy.areaPlaceholder}
              value={area}
              aria-invalid={Boolean(errors.area)}
              aria-describedby={describedBy}
              onChange={(event) => setArea(event.target.value)}
              required
            />
          )}
        </Field>
        <Field
          id="request-time"
          label={formCopy.preferredTime}
          hint={formCopy.preferredHint}
          error={errors.preferredTime}
        >
          {(describedBy) => (
            <input
              id="request-time"
              className="input"
              name="preferred-time"
              maxLength={160}
              placeholder={formCopy.preferredPlaceholder}
              value={preferredTime}
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={describedBy}
              onChange={(event) => setPreferredTime(event.target.value)}
            />
          )}
        </Field>
        <Field
          id="request-location"
          label={formCopy.location}
          hint={formCopy.locationHint}
          error={errors.location}
        >
          {(describedBy) => (
            <input
              id="request-location"
              className="input"
              name="location"
              autoComplete="street-address"
              maxLength={300}
              value={locationNote}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={describedBy}
              onChange={(event) => setLocationNote(event.target.value)}
            />
          )}
        </Field>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? formCopy.sending : formCopy.submitRequest}
        </button>
      </form>
    </div>
  );
}
