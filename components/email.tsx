"use client";

import { useState } from "react";
import { Mail, AlertCircle, Copy, Check, Send } from "lucide-react";

const TO_EMAIL = "ken.j.schmidt@huntington.com";
const MAX_MESSAGE = 1500; // keeps the mailto link within browser/email-app limits

type Values = { firstName: string; lastName: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "opening" | "opened";

const EMPTY: Values = { firstName: "", lastName: "", email: "", phone: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+().\-\s]{7,20}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  const len = v.message.trim().length;
  if (len < 10) e.message = "Please enter a message of at least 10 characters.";
  else if (len > MAX_MESSAGE) e.message = `Please keep your message under ${MAX_MESSAGE.toLocaleString()} characters.`;
  return e;
}

function buildEmail(v: Values) {
  const name = `${v.firstName.trim()} ${v.lastName.trim()}`;
  const subject = `New website inquiry from ${name}`;
  const body =
    `Name: ${name}\n` +
    `Email: ${v.email.trim()}\n` +
    `Phone: ${v.phone.trim() || "Not provided"}\n\n` +
    `Message:\n${v.message.trim()}\n`;
  return { subject, body };
}

export default function Email() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState<{ subject: string; body: string } | null>(null);

  const update = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "opening") return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const mail = buildEmail(values);
    setSent(mail);
    setStatus("opening");

    window.location.href =
      `mailto:${TO_EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;

    setTimeout(() => setStatus("opened"), 800);
  };

  const copyMessage = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(`To: ${TO_EMAIL}\nSubject: ${sent.subject}\n\n${sent.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const input = (hasError?: string) =>
    `w-full rounded-xl border bg-slate-50 px-4 py-3 text-[#000C1C] placeholder:text-slate-400 transition
     focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#236193]/40 focus:border-[#236193]
     ${hasError ? "border-red-400" : "border-slate-200"}`;

  const field = (
    k: keyof Values,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    required = true,
  ) => (
    <div>
      <label htmlFor={`contact-${k}`} className="mb-1.5 block text-sm font-semibold text-[#000C1C]">
        {label}{" "}
        {required ? <span className="text-red-500">*</span> : <span className="font-normal text-slate-400">(optional)</span>}
      </label>
      <input
        id={`contact-${k}`}
        name={k}
        value={values[k]}
        onChange={update(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `contact-${k}-error` : undefined}
        className={input(errors[k])}
        {...props}
      />
      {errors[k] && <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-red-600">{errors[k]}</p>}
    </div>
  );

  if (status === "opened" && sent) {
    return (
      <div role="status" className="rounded-2xl border border-[#236193]/20 bg-[#e8f0f7] px-6 py-8 text-center">
        <Mail className="mx-auto h-12 w-12 text-[#236193]" />
        <h4 className="mt-4 text-xl font-bold text-[#000C1C]">Almost done: press Send in your email app</h4>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          Your email app should have opened with your message to Ken already filled in.
          Your message is only delivered after you press <b>Send</b> there.
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-200 bg-white p-4 text-left">
          <p className="flex items-start gap-2 text-sm text-slate-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#236193]" />
            Email app didn’t open? Copy your message and send it to{" "}
            <a href={`mailto:${TO_EMAIL}`} className="font-semibold text-[#236193] break-all">{TO_EMAIL}</a>,
            or call <a href="tel:+16304798545" className="font-semibold text-[#236193]">(630) 479-8545</a>.
          </p>
          <button
            type="button"
            onClick={copyMessage}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#236193] px-4 py-2.5 text-sm font-semibold text-[#236193] hover:bg-[#e8f0f7]"
          >
            {copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy message</>}
          </button>
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => (window.location.href =
              `mailto:${TO_EMAIL}?subject=${encodeURIComponent(sent.subject)}&body=${encodeURIComponent(sent.body)}`)}
            className="rounded-xl bg-[#236193] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1c5079]"
          >
            Open email app again
          </button>
          <button
            type="button"
            onClick={() => { setStatus("idle"); setValues(EMPTY); setSent(null); }}
            className="rounded-xl border border-[#236193] px-5 py-2.5 text-sm font-semibold text-[#236193] hover:bg-white"
          >
            Write a new message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 100, placeholder: "John" })}
        {field("lastName", "Last name", { type: "text", autoComplete: "family-name", maxLength: 100, placeholder: "Smith" })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("email", "Email", { type: "email", autoComplete: "email", maxLength: 254, placeholder: "you@example.com" })}
        {field("phone", "Phone number", { type: "tel", autoComplete: "tel", maxLength: 20, placeholder: "(555) 555-5555" }, false)}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#000C1C]">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={MAX_MESSAGE}
          value={values.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-count"}
          placeholder="How can Ken help you?"
          className={`${input(errors.message)} resize-y`}
        />
        <div className="mt-1.5 flex justify-between gap-3 text-sm">
          {errors.message
            ? <p id="contact-message-error" className="text-red-600">{errors.message}</p>
            : <span />}
          <span id="contact-message-count" className="shrink-0 text-slate-400">
            {values.message.length}/{MAX_MESSAGE}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "opening"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#236193] px-6 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(35,97,147,0.8)] transition hover:bg-[#1c5079] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "opening" ? (
          <><Mail className="h-5 w-5 animate-pulse" /> Opening your email app…</>
        ) : (
          <><Send className="h-5 w-5" /> Send Message</>
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        This opens your email app with your message to {TO_EMAIL} filled in. Press Send there to deliver it.
      </p>
    </form>
  );
}