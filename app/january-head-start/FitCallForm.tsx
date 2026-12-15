"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { januaryStatus, useJanuaryWindow } from "../../components/site/useJanuaryWindow";
import { isValidEmail } from "../../lib/formValidation";
import styles from "./FitCallForm.module.css";

const markets = [
  "Ireland",
  "United Kingdom",
  "Spain",
  "France",
  "Italy",
  "Finland",
  "Belgium",
  "Germany",
  "Not sure yet",
];

const emptyValues = {
  name: "",
  email: "",
  company: "",
  market: "",
  offering: "",
};

type FieldName = keyof typeof emptyValues;
type Errors = Partial<Record<FieldName, string>>;

export function FitCallForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  const windowStatus = useJanuaryWindow("requests");
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  function updateField(field: FieldName, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || submitted) return;
    if (januaryStatus() !== "open") {
      setFailure("The request window is closed.");
      return;
    }
    setFailure("");

    const nextErrors: Errors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    const emailInput = formRef.current?.elements.namedItem("email") as HTMLInputElement | null;
    if (!values.email.trim()) {
      nextErrors.email = "Enter your work email.";
    } else if (!isValidEmail(values.email) || (emailInput && !emailInput.validity.valid)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.company.trim()) nextErrors.company = "Enter your company name.";

    setErrors(nextErrors);
    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      const field = formRef.current?.elements.namedItem(firstInvalidField) as HTMLElement | null;
      field?.focus();
      return;
    }

    const message = [
      "January Head Start 2027 | Request for a 20-minute fit call",
      "Company: " + values.company.trim(),
      "Priority market: " + (values.market || "Discuss on the call"),
      "Offering: " + (values.offering.trim() || "Discuss on the call"),
    ].join("\n");

    submitting.current = true;
    setSending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        redirect: "error",
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          reason: "Platform & Market Fit",
          message,
          marketingOptIn: false,
        }),
      });
      if (response.status === 429) {
        setFailure("Too many requests. Please wait a few minutes or email us.");
        return;
      }
      const result = await response.json();
      if (!response.ok || result?.success !== true || result?.mode === "dev") {
        throw new Error("Request unconfirmed");
      }
      setValues(emptyValues);
      setSubmitted(true);
    } catch {
      setFailure("We couldn’t confirm your request. Please try again or email us.");
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className={styles.success} ref={successRef} tabIndex={-1} role="status">
        <span className={styles.successIcon} aria-hidden="true"><Check size={24} /></span>
        <p className={styles.eyebrow}>January Head Start</p>
        <h3>Request received.</h3>
        <p>We’ll email you to arrange your 20-minute call. No place has been reserved and no subscription has started.</p>
      </div>
    );
  }

  if (windowStatus === "closed" || windowStatus === "upcoming") {
    return (
      <div className={styles.success} role="status">
        <h3>{windowStatus === "closed" ? "Requests have closed." : "Requests open on 15 December 2026."}</h3>
        <p>For other ways to get started with Civant, <Link href="/pricing">explore Summit</Link>.</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      method="post"
      action="/api/contact"
      aria-busy={sending}
      noValidate
      aria-label="Request a call"
      aria-describedby={`${id}-privacy`}
    >
      <p className={styles.requiredNote}>Fields marked * are required.</p>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor={`${id}-name`}>Your name <span aria-hidden="true">*</span></label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            readOnly={sending}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
          {errors.name && <p className={styles.error} id={`${id}-name-error`}>{errors.name}</p>}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${id}-email`}>Work email <span aria-hidden="true">*</span></label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            readOnly={sending}
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
          {errors.email && <p className={styles.error} id={`${id}-email-error`}>{errors.email}</p>}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor={`${id}-company`}>Company <span aria-hidden="true">*</span></label>
          <input
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            required
            maxLength={160}
            readOnly={sending}
            value={values.company}
            onChange={(event) => updateField("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${id}-company-error` : undefined}
          />
          {errors.company && <p className={styles.error} id={`${id}-company-error`}>{errors.company}</p>}
        </div>

      </div>

      <details className={styles.optionalDetails}>
        <summary>Tell us more about your business <span>(optional)</span></summary>
        <div className={styles.optionalFields}>
          <div className={styles.field}>
            <label htmlFor={`${id}-market`}>Which market are you interested in?</label>
            <select id={`${id}-market`} name="market" disabled={sending} value={values.market} onChange={(event) => updateField("market", event.target.value)}>
              <option value="">Discuss on the call</option>
              {markets.map((market) => <option value={market} key={market}>{market}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${id}-offering`}>What products or services do you sell?</label>
            <textarea id={`${id}-offering`} name="offering" rows={3} maxLength={1000}
              readOnly={sending}
              value={values.offering} onChange={(event) => updateField("offering", event.target.value)} />
          </div>
        </div>
      </details>

      <noscript><p>To request a call, email <a href="mailto:hello@civant.eu">hello@civant.eu</a>.</p></noscript>
      {failure && (
        <p className={styles.error} role="alert">
          {failure} <a href="mailto:hello@civant.eu?subject=January%20Head%20Start">hello@civant.eu</a>
        </p>
      )}
      <button className={styles.submitButton} type="submit" disabled={sending || windowStatus !== "open"}>
        <span>{sending ? "Sending request…" : "Request my free 20-minute call"}</span>
        <ArrowRight size={19} aria-hidden="true" />
      </button>
      <div className={styles.privacy} id={`${id}-privacy`}>
        <p>We’ll email you to arrange a suitable time.</p>
        <p>There’s no obligation to subscribe. Requesting a call does not reserve a place.</p>
        <p>
          <Link href="/legal/privacy" prefetch={false} target="_blank" rel="noopener noreferrer" aria-label="Privacy policy (opens in a new tab)">Privacy policy</Link>
          {" · "}
          <Link href="/legal/january-head-start-2027" prefetch={false} target="_blank" rel="noopener noreferrer" aria-label="Promotion terms (opens in a new tab)">Promotion terms</Link>
        </p>
      </div>
    </form>
  );
}
