import Link from "next/link";
import { cases, engagements, method, services, stack } from "@/lib/content";
import { Button, Container, SampleTag, SectionHead } from "./ui";

export function StackStrip() {
  const items = [...stack, ...stack];
  return (
    <div className="overflow-hidden border-y border-line py-5">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((s, i) => (
          <span key={i} className="label flex items-center gap-12 text-muted">
            {s}
            <span className="text-signal">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesGrid({ index = "02" }: { index?: string }) {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHead
          index={index}
          label="What we build"
          title={
            <>
              Six capabilities. <span className="text-muted">One team that owns them end to end.</span>
            </>
          }
        />
        <div data-reveal-stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-6">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`group relative flex min-h-72 flex-col justify-between p-7 transition-colors ${
                s.lead ? "bg-ink text-paper md:col-span-6 md:min-h-96" : `bg-paper hover:bg-paper-2 ${i <= 2 ? "md:col-span-3" : "md:col-span-2"}`
              }`}
            >
              <div className="flex items-start justify-between">
                <span className={`label ${s.lead ? "text-signal" : "text-muted"}`}>{s.index}</span>
                {s.lead && (
                  <span className="label rounded-full bg-signal px-2.5 py-1 text-[0.6rem] text-paper">Lead offer</span>
                )}
              </div>
              <div>
                <h3 className={`font-medium tracking-tight ${s.lead ? "text-4xl md:text-7xl" : "text-2xl"}`}>{s.name}</h3>
                <p className={`mt-3 ${s.lead ? "text-lg text-paper/70" : "text-muted"}`}>{s.short}</p>
                {s.lead && (
                  <ul data-reveal-stagger className="mt-8 grid gap-2 border-t border-line-dark pt-6 text-sm text-paper/70 md:grid-cols-3">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex gap-3">
                        <span className="text-signal">→</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                )}
                <span
                  className={`label mt-6 inline-flex items-center gap-2 transition-transform group-hover:translate-x-1 ${
                    s.lead ? "text-paper" : "text-ink"
                  }`}
                >
                  Explore <span className="text-signal">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function MethodSection({ index = "03", dark = true }: { index?: string; dark?: boolean }) {
  return (
    <section className={`${dark ? "grid-lines-dark bg-ink text-paper" : ""} py-24 md:py-32`}>
      <Container>
        <SectionHead
          dark={dark}
          index={index}
          label="Method"
          title={
            <>
              Ideate. Design. Build. Scale.
              <br />
              <span className={dark ? "text-paper/40" : "text-muted"}>And we stay after launch.</span>
            </>
          }
          intro="Every engagement starts with a free solution consultation. We build around your business, then maintain and scale what we built."
        />
        <ol data-reveal-stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-4">
          {method.map((m) => (
            <li key={m.name} className={`${dark ? "bg-ink-2" : "bg-paper"} flex min-h-80 flex-col justify-between p-7`}>
              <div className="flex items-center justify-between">
                <span className="label text-signal">{m.index}</span>
                <span className={`label ${dark ? "text-paper/40" : "text-muted"}`}>{m.time}</span>
              </div>
              <div>
                <h3 className="text-4xl font-medium tracking-tight">{m.name}</h3>
                <p className={`mt-4 ${dark ? "text-paper/65" : "text-muted"}`}>{m.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function WorkList({ index = "04", limit }: { index?: string; limit?: number }) {
  const list = limit ? cases.slice(0, limit) : cases;
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHead
          index={index}
          label="Selected work"
          title={
            <>
              Outcomes, not deliverables.
              <br />
              <span className="text-muted">Every project ships with a number.</span>
            </>
          }
        />
        <div data-reveal-stagger className="mt-16 grid gap-5 md:grid-cols-2">
          {list.map((c, i) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-line bg-paper p-7 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[0_20px_50px_-25px_rgba(14,14,12,0.35)]"
            >
              <div className="flex items-center justify-between">
                <span className="label text-muted">
                  {String(i + 1).padStart(2, "0")} · {c.sector}
                </span>
                <SampleTag />
              </div>
              <div className="mt-16 flex items-end justify-between gap-6">
                <div>
                  <h3 className="max-w-md text-2xl font-medium tracking-tight md:text-3xl">{c.title}</h3>
                  <p className="label mt-4 text-muted">{c.service}</p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="display text-6xl text-signal md:text-7xl">{c.metric.value}</div>
                  <div className="label mt-2 text-muted">{c.metric.label}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {limit && (
          <div className="mt-10">
            <Button href="/work" variant="ghost">
              All work
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}

export function Engagements({ index = "06" }: { index?: string }) {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHead
          index={index}
          label="Engagements"
          title={
            <>
              Start free. <span className="text-muted">Everything after is built for you.</span>
            </>
          }
        />
        <div data-reveal-stagger className="mt-16 grid gap-5 md:grid-cols-3">
          {engagements.map((e) => (
            <div
              key={e.name}
              className={`flex flex-col rounded-3xl border p-7 ${
                e.featured ? "border-ink bg-ink text-paper" : "border-line bg-paper"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-medium tracking-tight">{e.name}</h3>
                <span className={`label ${e.featured ? "text-signal" : "text-muted"}`}>{e.term}</span>
              </div>
              <p className={`mt-4 ${e.featured ? "text-paper/70" : "text-muted"}`}>{e.body}</p>
              <ul className={`mt-8 flex-1 space-y-3 border-t pt-6 text-sm ${e.featured ? "border-line-dark" : "border-line"}`}>
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="text-signal">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant={e.featured ? "light" : "primary"} className="mt-8 self-start">
                Talk to us
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CTA() {
  return (
    <section className="px-5 pb-24 md:px-10">
      <div className="grid-lines-dark relative mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] bg-ink px-7 py-20 text-paper md:px-16 md:py-28">
        <div
          aria-hidden
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-signal opacity-30 blur-[120px]"
        />
        <div className="label text-paper/50">
          <span className="text-signal">●</span> Start a project
        </div>
        <h2 className="display relative mt-6 max-w-4xl text-5xl md:text-8xl">
          Tell us the work you want gone.
        </h2>
        <p className="relative mt-6 max-w-xl text-lg text-paper/65">
          Start with a free solution consultation. We map one workflow with you and tell you honestly what we would
          build.
        </p>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <Button href="/contact" variant="light">
            Book a free consultation
          </Button>
          <Button href="/work" variant="ghost" className="border-line-dark text-paper hover:border-paper">
            See the work
          </Button>
        </div>
      </div>
    </section>
  );
}
