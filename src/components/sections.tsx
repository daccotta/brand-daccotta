import Link from "next/link";
import type { ReactNode } from "react";
import { stories } from "@/lib/content";
import { OpsFeed } from "./OpsFeed";
import { TiltFloat } from "./motion";
import { Button, Container } from "./ui";

/* Viewfinder frame with corner marks and two HUD labels, in the triplespeed spirit. */
export function Frame({
  left,
  right,
  children,
  className = "",
}: {
  left: string;
  right: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative px-6 py-14 md:px-16 md:py-20 ${className}`}>
      <span aria-hidden className="corner left-0 top-0 border-l-2 border-t-2" />
      <span aria-hidden className="corner right-0 top-0 border-r-2 border-t-2" />
      <span aria-hidden className="corner bottom-0 left-0 border-b-2 border-l-2" />
      <span aria-hidden className="corner bottom-0 right-0 border-b-2 border-r-2" />
      <div className="label flex flex-wrap justify-between gap-3 text-muted">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {children}
    </div>
  );
}

/* Big "from → to" line, e.g. "0 → 3 flows". */
export function FromTo({ from, to, className = "" }: { from: string; to: string; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.25em] ${className}`}>
      <span className="text-muted">{from}</span>
      <span className="text-signal">→</span>
      <span>{to}</span>
    </span>
  );
}

export function Stories() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-6xl md:text-[8rem]">
            Success
            <br />
            stories.
          </h2>
          <p className="label max-w-xs text-muted">{"// Real teams. Real systems. Still running."}</p>
        </div>
        <div data-reveal-stagger className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2">
          {stories.map((s, i) => (
            <article key={s.client} className="flex flex-col justify-between gap-12 bg-paper p-7 md:p-10">
              <div>
                <div className="label flex items-center justify-between text-muted">
                  <span>
                    {"// STORY_0"}
                    {i + 1} · {s.sector}
                  </span>
                  {!s.factsConfirmed ? (
                    <span className="rounded-full border border-dashed border-signal px-2 py-0.5 text-[0.62rem] text-signal">
                      Draft · confirm facts
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-ok">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> live
                    </span>
                  )}
                </div>
                <div className="mt-10 text-3xl font-semibold tracking-tight">{s.client}</div>
                <div className="display mt-6 text-5xl md:text-6xl">
                  <FromTo from={s.line.from} to={s.line.to} />
                </div>
                <div className="label mt-3 text-muted">{s.line.note}</div>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-md text-muted">{s.body}</p>
              </div>
              <div className="border-t border-line pt-6">
                <blockquote className="text-lg leading-snug">
                  “{s.quote}”
                </blockquote>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="label text-muted">
                    {s.by}
                    {!s.approved && <span className="ml-2 text-signal">· draft quote</span>}
                  </span>
                  {s.href && (
                    <Link href={s.href} className="label text-ink hover:text-signal">
                      Read the build →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

const keepRunning = [
  { k: "Watched", v: "Every agent and workflow is monitored. We catch breaks before you do." },
  { k: "Improved", v: "Weekly releases on what we built. It gets faster and smarter every month." },
  { k: "Scaled", v: "When one workflow runs itself, we automate the next one." },
];

/* The USP: we don't hand over and leave. */
export function KeepRunning() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-signal-soft/60 py-24 md:py-32">
      <div aria-hidden className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-signal/25 blur-[150px]" />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal className="label text-ink">
              <span className="pulse-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
              {"// WHY_DACCOTTA"}
            </div>
            <h2 data-reveal className="display mt-8 text-6xl md:text-8xl">
              Launch is
              <br />
              <span className="text-signal">day one.</span>
            </h2>
            <p data-reveal className="mt-8 max-w-lg text-xl">
              Most teams ship and leave. We stay, run it and keep making it better. That is how your business gets to
              10x.
            </p>
            <div data-reveal className="display mt-10 text-4xl md:text-5xl">
              <FromTo from="Manual" to="automated" />
              <span className="label ml-4 align-middle text-muted">in weeks</span>
            </div>
            <ul data-reveal-stagger className="mt-12 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-3">
              {keepRunning.map((x) => (
                <li key={x.k}>
                  <div className="text-xl font-semibold tracking-tight">{x.k}.</div>
                  <p className="mt-2 text-sm text-ink/70">{x.v}</p>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10">
              <Button href="/contact">Book a $0 consultation</Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <TiltFloat>
              <OpsFeed />
            </TiltFloat>
          </div>
        </div>
      </Container>
    </section>
  );
}
