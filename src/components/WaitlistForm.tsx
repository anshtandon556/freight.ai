"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

type FormStatus = "idle" | "submitting" | "success";

export function WaitlistForm() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<FormStatus>("idle");

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>): void {
    setEmail(event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!email.trim()) return;

    setStatus("submitting");

    // TODO: replace with POST to /api/waitlist when the API route is ready.
    // Simulates network latency; remove the timeout when wired to a real endpoint.
    setTimeout(() => {
      setStatus("success");
    }, 600);
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-blue-700 bg-blue-900/60 px-6 py-4">
        <span className="text-2xl" aria-hidden="true">
          ✓
        </span>
        <div>
          <p className="font-semibold text-white">You&apos;re on the list.</p>
          <p className="text-sm text-blue-200">
            We&apos;ll reach out to {email} as we onboard early partners.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
      aria-label="Waitlist signup"
    >
      <label htmlFor="waitlist-email" className="sr-only">
        Work email address
      </label>
      <input
        id="waitlist-email"
        type="email"
        name="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="Work email address"
        required
        disabled={status === "submitting"}
        className="flex-1 rounded-lg border border-blue-700 bg-blue-900/50 px-4 py-3 text-sm text-white placeholder-blue-400 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-50 disabled:opacity-60"
      >
        {status === "submitting" ? "Joining…" : "Join the waitlist"}
      </button>
    </form>
  );
}
