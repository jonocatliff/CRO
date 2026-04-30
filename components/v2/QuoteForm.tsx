"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { capture } from "@/lib/posthog-client";

export default function QuoteForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const payload = {
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
      submittedAt: new Date().toISOString(),
    };

    // Track conversion event in PostHog.
    capture("quote_submitted", { page: payload.page, has_phone: Boolean(payload.phone) });

    // Forward to LeadConnector webhook (fire-and-forget; don't block redirect).
    fetch(
      "https://services.leadconnectorhq.com/hooks/t9Oq9bMWtOjZsfpDCFVa/webhook-trigger/8c1a5dc7-4d18-473a-bc6c-84a882452e48",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }
    ).catch(() => {});

    router.push("/thank-you/");
  }

  return (
    <section id="quote" className="bg-[#1a4d2e] py-20 text-white">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 md:grid-cols-2 md:px-10">
        {/* Left copy */}
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7fc99c]">
            Get your free quote
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            On-site quote in <span className="text-[#7fc99c]">24 hours</span>.
          </h2>
          <ul className="space-y-2 text-[15px] text-white/80">
            <li className="flex gap-2"><span className="text-[#7fc99c]">✓</span> No-pressure consultation</li>
            <li className="flex gap-2"><span className="text-[#7fc99c]">✓</span> Fixed-price written quote</li>
            <li className="flex gap-2"><span className="text-[#7fc99c]">✓</span> Toronto-based crew</li>
          </ul>
          <p className="pt-4 text-sm text-white/65">
            Or call us directly:{" "}
            <a
              href="tel:+11234567890"
              className="font-bold text-white underline"
              data-cta="phone"
              data-source="quote-form"
            >
              (123) 456-7890
            </a>
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-7 text-[#1a1a1a] shadow-2xl"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="First name" name="firstName" placeholder="Jane" required />
            <Field label="Last name" name="lastName" placeholder="Doe" required />
          </div>
          <Field label="Email" name="email" type="email" placeholder="jane@email.com" required />
          <Field label="Phone" name="phone" type="tel" placeholder="(416) 555-0123" required />

          <button
            type="submit"
            disabled={submitting}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-[#1e8a3e] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#176d31] disabled:opacity-70"
          >
            {submitting ? "Sending…" : "Get my free quote →"}
          </button>

          <p className="mt-4 text-center text-xs text-[#1a1a1a]/55">
            We'll call you within 24 hours. No spam, ever.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="mt-3 block first:mt-0">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1a1a1a]/55">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-black/15 bg-white px-4 py-3 text-base font-medium text-[#1a1a1a] outline-none transition-all placeholder:text-[#1a1a1a]/35 focus:border-[#1e8a3e] focus:ring-2 focus:ring-[#1e8a3e]/20"
      />
    </label>
  );
}
