"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#236193]";

export default function Email() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input name="name" required placeholder="Your name" aria-label="Your name" className={inputClass} />
      <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={inputClass} />
      <input name="phone" type="tel" placeholder="Phone (optional)" aria-label="Phone" className={inputClass} />
      <textarea name="message" required rows={6} placeholder="Your message" aria-label="Your message" className={inputClass} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#236193] hover:bg-[#000C1C] text-white py-6 text-lg rounded-xl"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </Button>

      <div role="status">
        {status === "sent" && <p className="text-green-700">Message sent. Thank you!</p>}
        {status === "error" && <p className="text-red-600">{error}</p>}
      </div>
    </form>
  );
}