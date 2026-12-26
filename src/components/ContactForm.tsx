"use client";

import { useState } from "react";
import { services, site } from "@/lib/content";

const budgets = ["Just an idea", "Running business", "Scaling up", "Not sure yet"];

// TODO: replace the mailto hand-off with a server action / API route that
// posts to the lead inbox or CRM once the destination is confirmed.
export function ContactForm() {
  const [picked, setPicked] = useState<string[]>(["AI Automation"]);
  const [budget, setBudget] = useState(budgets[3]);
  const [sent, setSent] = useState(false);

  function toggle(name: string) {
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company")}`,
      `Email: ${f.get("email")}`,
      `Interested in: ${picked.join(", ")}`,
      `Stage: ${budget}`,
      "",
      `${f.get("brief")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Free consultation — ${f.get("company") || f.get("name")}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "w-full rounded-2xl border border-line bg-paper px-5 py-4 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset>
        <legend className="label text-muted">01 / What do you need?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {services.map((s) => {
            const on = picked.includes(s.name);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.name)}
                className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${
                  on ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="grid gap-4 md:grid-cols-2">
        <legend className="label mb-4 text-muted">02 / About you</legend>
        <label className="block">
          <span className="sr-only">Name</span>
          <input required name="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Company</span>
          <input name="company" placeholder="Company" className={field} />
        </label>
        <label className="block md:col-span-2">
          <span className="sr-only">Work email</span>
          <input required type="email" name="email" placeholder="Work email" className={field} />
        </label>
      </fieldset>

      <fieldset>
        <legend className="label text-muted">03 / Where are you today?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={budget === b}
              onClick={() => setBudget(b)}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${
                budget === b ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="label text-muted">04 / The work you want gone</span>
        <textarea
          required
          name="brief"
          rows={5}
          placeholder="Describe the workflow, the tools involved and what success looks like."
          className={`${field} mt-4 resize-none`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-medium text-paper transition-colors hover:bg-signal"
        >
          Request free consultation
          <span className="h-1.5 w-1.5 rounded-full bg-signal group-hover:bg-paper" />
        </button>
        {sent && <span className="label text-ok">Opening your email client…</span>}
      </div>
    </form>
  );
}
