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
      <div className="border border-line p-12 text-center">
        <p className="font-display italic text-3xl mb-3">You&apos;re in.</p>
        <p className="text-ink/60 text-sm">
          Thanks for signing up — we&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-2">
        <label htmlFor="programInterest" className="tracked-label text-[11px]">
          Program Interest
        </label>
        <select
          id="programInterest"
          name="programInterest"
          required
          className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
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
          <label htmlFor="parentName" className="tracked-label text-[11px]">
            Parent / Guardian Name
          </label>
          <input
            id="parentName"
            name="parentName"
            required
            className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="childName" className="tracked-label text-[11px]">
            Son&apos;s Name
          </label>
          <input
            id="childName"
            name="childName"
            required
            className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
          />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 sm:gap-6">
        <div className="grid gap-2">
          <label htmlFor="childAge" className="tracked-label text-[11px]">
            Son&apos;s Age
          </label>
          <input
            id="childAge"
            name="childAge"
            type="number"
            min={5}
            max={19}
            required
            className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="phone" className="tracked-label text-[11px]">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className="tracked-label text-[11px]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="tracked-label text-[11px]">
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="border border-line bg-cream px-4 py-3 focus:outline-none focus:border-ink transition-colors"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-ink/70">
          Something went wrong — please try again or reach out on Instagram.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="tracked-label text-[11px] bg-ink text-cream px-8 py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-60 w-fit"
      >
        {status === "submitting" ? "Sending..." : "Sign Up"}
      </button>
    </form>
  );
}
