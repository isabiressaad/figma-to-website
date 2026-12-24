"use client";

import { useState } from "react";
import { TREKS } from "@/lib/treks";

type Errors = Partial<Record<"name" | "email", string>>;

export function RequestForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(data.get("name") || "").trim()) next.name = "Enter your name so your guide knows who to expect.";
    const email = String(data.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email address like name@example.com.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // Demo site: no backend. In a client project this posts to their CRM, email or booking tool.
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <div className="rounded-2xl bg-juniper-deep/60 p-8" role="status">
        <p className="font-display text-3xl font-bold condensed">Request sent</p>
        <p className="mt-3 max-w-prose text-limestone/80">
          We&apos;ll reply to {sentTo} within 48 hours with the dates and guides available for your group.
        </p>
        <button type="button" className="btn-quiet mt-6 border-limestone/30 text-limestone hover:border-limestone" onClick={() => setSentTo(null)}>
          Send another request
        </button>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl border border-limestone/25 bg-juniper-deep/40 px-4 py-3 text-snow placeholder:text-limestone/40 focus:border-ochre focus:outline-none";
  const label = "text-sm font-semibold text-limestone";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
        {errors.name && <p id="name-error" className="mt-2 text-sm text-ochre-soft">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        {errors.email && <p id="email-error" className="mt-2 text-sm text-ochre-soft">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="trek" className={label}>Trek</label>
        <select id="trek" name="trek" className={field} defaultValue="toubkal">
          {TREKS.map((t) => (
            <option key={t.id} value={t.id}>{t.name}, {t.days} days</option>
          ))}
          <option value="custom">Not sure yet, help me choose</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="month" className={label}>Month</label>
          <select id="month" name="month" className={field} defaultValue="May">
            {["March", "April", "May", "June", "September", "October", "November"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="people" className={label}>People</label>
          <input id="people" name="people" type="number" min={1} max={12} defaultValue={2} className={field} />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Anything we should know? <span className="font-normal text-limestone/60">(optional)</span></label>
        <textarea id="message" name="message" rows={3} className={field} placeholder="Fitness level, diet, flights already booked…" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-ochre w-full sm:w-auto">Request dates</button>
        <p className="mt-3 text-sm text-limestone/60">No payment now. We confirm dates and guides first.</p>
      </div>
    </form>
  );
}
