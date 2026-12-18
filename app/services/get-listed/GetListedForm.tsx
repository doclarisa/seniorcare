"use client";

import { useState } from "react";

const BADGE_BASE = "https://www.chicagocareforseniors.com/services/";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 text-base";

export function GetListedForm({ categories }: { categories: { slug: string; name: string }[] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [category, setCategory] = useState(categories[0]?.slug ?? "");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/services/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("done");
    } else {
      const data = await res?.json().catch(() => null);
      setError(data?.error ?? "Something went wrong. Please email info@chicagocareforseniors.com.");
      setStatus("error");
    }
  }

  if (status === "done") {
    const categoryName = categories.find((c) => c.slug === category)?.name ?? "";
    const badge = `<a href="${BADGE_BASE}${category}">Listed in ${categoryName} on Chicago Care for Seniors</a>`;
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-slate-700">
        <p className="font-semibold text-slate-900">Thanks, we&apos;ve received your submission.</p>
        <p className="mt-2">
          We review each business by hand and will email you when your listing is live, usually within
          a week.
        </p>
        <p className="mt-4 text-sm">
          Optional: once you&apos;re listed, you can show families where to find you by adding this link
          to your website. It isn&apos;t required for a listing.
        </p>
        <textarea
          readOnly
          value={badge}
          rows={3}
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-2 font-mono text-xs"
          onFocus={(e) => e.currentTarget.select()}
        />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-slate-800">
        Category
        <select
          name="category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={input}
        >
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-slate-800">
        Business name
        <input name="name" required minLength={2} className={input} />
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-800">
          City
          <input name="city" required className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Areas you serve
          <input name="serviceArea" placeholder="e.g. Cook and DuPage counties" className={input} />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-800">
          Website
          <input name="website" type="url" placeholder="https://" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Phone
          <input name="phone" type="tel" className={input} />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-800">
        License number or credentials
        <input
          name="credentials"
          placeholder="e.g. IDPH license #, ARDC #, NASMM member, CAPS"
          className={input}
        />
      </label>
      <label className="block text-sm font-medium text-slate-800">
        What you do for families (a few sentences)
        <textarea name="description" required maxLength={1200} rows={4} className="mt-1 block w-full rounded-lg border border-slate-300 p-3 text-base" />
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-800">
          Your name
          <input name="contactName" required className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Your email
          <input name="contactEmail" type="email" required className={input} />
        </label>
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status === "error" && <p className="text-sm font-medium text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-6 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit for review"}
      </button>
    </form>
  );
}
