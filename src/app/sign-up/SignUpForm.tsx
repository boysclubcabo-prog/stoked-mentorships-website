"use client";

import { useState } from "react";

export default function SignUpForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-ink/15 p-10 text-center">
        <p className="font-display text-3xl mb-3">You&apos;re in.</p>
        <p className="text-ink/70">
          Thanks for signing up — we&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-2">
        <label htmlFor="programInterest" className="tracked-label text-xs">
          Program Interest
        </label>
        <select
          id="programInterest"
          name="programInterest"
          required
          className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
        >
          <option value="">Select one</option>
          <option value="Brotherhood">Brotherhood (In Person)</option>
          <option value="Online Brotherhood">Online Brotherhood</option>
          <option value="Private">Private (1-on-1)</option>
          <option value="Not sure">Not sure yet</option>
        </select>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 sm:gap-6">
        <div className="grid gap-2">
          <label htmlFor="parentName" className="tracked-label text-xs">
            Parent / Guardian Name
          </label>
          <input
            id="parentName"
            name="parentName"
            required
            className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="childName" className="tracked-label text-xs">
            Son&apos;s Name
          </label>
          <input
            id="childName"
            name="childName"
            required
            className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
          />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 sm:gap-6">
        <div className="grid gap-2">
          <label htmlFor="childAge" className="tracked-label text-xs">
            Son&apos;s Age
          </label>
          <input
            id="childAge"
            name="childAge"
            type="number"
            min={5}
            max={19}
            required
            className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="phone" className="tracked-label text-xs">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className="tracked-label text-xs">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="tracked-label text-xs">
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="rounded-lg border border-ink/20 bg-cream px-4 py-3"
        />
      </div>

      {status === "error" && (
        <p className="text-rust text-sm">
          Something went wrong — please try again or reach out on Instagram.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="tracked-label text-xs bg-rust text-cream px-8 py-4 rounded-full hover:bg-ink transition-colors disabled:opacity-60 w-fit"
      >
        {status === "submitting" ? "Sending..." : "Sign Up"}
      </button>
    </form>
  );
}
