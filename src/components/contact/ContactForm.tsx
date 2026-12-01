"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useId, useRef, useState } from "react";
import {
  contactFields,
  contactSchema,
  HONEYPOT_FIELD,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-schema";
import { useDebouncedValidation, type FieldErrors } from "./useDebouncedValidation";

const emptyValues: ContactInput = { name: "", email: "", subject: "", message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const fieldMeta: Record<ContactField, { label: string; type?: string; autoComplete?: string; placeholder: string }> = {
  name: { label: "Full Name", autoComplete: "name", placeholder: "Your full name" },
  email: { label: "Email Address", type: "email", autoComplete: "email", placeholder: "you@company.com" },
  subject: { label: "Subject", placeholder: "How can we help?" },
  message: { label: "Message", placeholder: "Tell us about your project or requirement…" },
};

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<ContactInput>(emptyValues);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const { errors, setErrors, schedule, cancelAll } = useDebouncedValidation(400);
  // Synchronous guard: blocks a second submit even before React re-renders the disabled button.
  const inFlight = useRef(false);

  const submitting = status.kind === "submitting";

  function handleChange(field: ContactField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status.kind === "success" || status.kind === "error") setStatus({ kind: "idle" });
    schedule(field, value);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;

    cancelAll();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactField;
        next[key] ??= issue.message;
      }
      setErrors(next);
      document.getElementById(`${formId}-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setErrors({});

    inFlight.current = true;
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, [HONEYPOT_FIELD]: honeypot }),
      });
      const data: { ok?: boolean; message?: string; fieldErrors?: FieldErrors } = await res
        .json()
        .catch(() => ({}));

      if (res.ok && data.ok) {
        setValues(emptyValues);
        setStatus({
          kind: "success",
          message: "Thank you! Your message has been sent. We'll get back to you soon.",
        });
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus({
        kind: "error",
        message: data.message ?? "Something went wrong while sending your message. Please try again.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error — please check your connection and try again.",
      });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className="relative rounded-xl border-t-4 border-sky bg-white p-6 shadow-xl shadow-navy/5 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {contactFields.map((field) => {
          const meta = fieldMeta[field];
          const id = `${formId}-${field}`;
          const errorId = `${id}-error`;
          const error = errors[field];
          const common = {
            id,
            name: field,
            value: values[field],
            placeholder: meta.placeholder,
            disabled: submitting,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            className: `w-full rounded-lg border bg-mist px-4 py-3 text-ink placeholder:text-slate-400 outline-none transition focus:bg-white focus:ring-4 disabled:opacity-60 ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-200 focus:border-sky focus:ring-sky/20"
            }`,
          };
          const wide = field === "subject" || field === "message";
          return (
            <div key={field} className={wide ? "sm:col-span-2" : undefined}>
              <label htmlFor={id} className="mb-2 block font-heading text-sm font-medium text-ink">
                {meta.label} <span className="text-ocean">*</span>
              </label>
              {field === "message" ? (
                <textarea
                  {...common}
                  rows={6}
                  className={`${common.className} resize-y`}
                  onChange={(e) => handleChange(field, e.target.value)}
                />
              ) : (
                <input
                  {...common}
                  type={meta.type ?? "text"}
                  autoComplete={meta.autoComplete}
                  onChange={(e) => handleChange(field, e.target.value)}
                />
              )}
              <p id={errorId} role={error ? "alert" : undefined} className="mt-1.5 min-h-5 text-sm text-red-600">
                {error}
              </p>
            </div>
          );
        })}
      </div>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input
          id={`${formId}-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-6 text-sm sm:order-2 sm:max-w-sm">
          {status.kind === "success" && (
            <p className="flex items-start gap-2 text-emerald-700">
              <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
              {status.message}
            </p>
          )}
          {status.kind === "error" && (
            <p className="flex items-start gap-2 text-red-600">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              {status.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-3 rounded-full bg-ocean py-3 pr-3 pl-7 font-heading font-medium text-white shadow-lg shadow-ocean/25 transition-colors hover:bg-ocean-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky disabled:cursor-not-allowed disabled:opacity-70 sm:order-1"
        >
          {submitting ? "Sending…" : "Send Message"}
          <span className="grid size-8 place-items-center rounded-full bg-ocean-deep">
            {submitting ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden />
            ) : (
              <Send className="size-4" aria-hidden />
            )}
          </span>
        </button>
      </div>
    </form>
  );
}
