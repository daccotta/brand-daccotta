import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/blocks";
import { Button, Container, SampleTag } from "@/components/ui";
import { cases, method, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = cases.filter((c) => c.service.includes(s.name.split(" ")[0])).slice(0, 2);
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="grid-lines border-b border-line">
        <Container className="pb-16 pt-36 md:pb-24 md:pt-44">
          <Link href="/services" className="label text-muted hover:text-ink">
            ← All services
          </Link>
          <div data-reveal-stagger className="mt-10 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="label text-signal">
                {s.index} / {s.lead ? "Lead offer" : "Capability"}
              </div>
              <h1 className="display mt-6 text-6xl md:text-9xl">{s.name}</h1>
              <p className="mt-8 max-w-2xl text-xl text-muted">{s.summary}</p>
              <div className="mt-10">
                <Button href="/contact">Scope a project</Button>
              </div>
            </div>
            <div className="self-end md:col-span-4">
              <div className="rounded-3xl border border-line bg-paper p-6">
                <div className="label text-muted">Built with</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.stack.map((t) => (
                    <span key={t} className="label rounded-full border border-line px-3 py-1.5 text-ink">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-16 md:grid-cols-2">
          <div>
            <div className="label text-muted">
              <span className="text-signal">01</span> / What changes
            </div>
            <ul className="mt-8 space-y-5">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-4 border-t border-line pt-5 text-2xl tracking-tight">
                  <span className="text-signal">→</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label text-muted">
              <span className="text-signal">02</span> / What you get
            </div>
            <ul data-reveal-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.deliverables.map((d, i) => (
                <li key={d} className="rounded-2xl border border-line p-5">
                  <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-6 text-lg font-medium">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="grid-lines-dark bg-ink py-24 text-paper">
        <Container>
          <div className="label text-paper/50">
            <span className="text-signal">03</span> / How it runs
          </div>
          <ol data-reveal-stagger className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-4">
            {method.map((m) => (
              <li key={m.name} className="bg-ink-2 p-6">
                <div className="label flex justify-between text-paper/40">
                  <span className="text-signal">{m.index}</span>
                  {m.time}
                </div>
                <h3 className="mt-10 text-3xl font-medium tracking-tight">{m.name}</h3>
                <p className="mt-3 text-sm text-paper/60">{m.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-24">
          <Container>
            <div className="label text-muted">
              <span className="text-signal">04</span> / Related work
            </div>
            <div data-reveal-stagger className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((c) => (
                <Link key={c.slug} href={`/work/${c.slug}`} className="rounded-3xl border border-line p-7 hover:border-ink">
                  <div className="flex justify-between">
                    <span className="label text-muted">{c.sector}</span>
                    {c.sample ? <SampleTag /> : <span className="label text-muted">{c.client}</span>}
                  </div>
                  <h3 className="mt-12 text-2xl font-medium tracking-tight">{c.title}</h3>
                  <div className="display mt-6 text-5xl text-signal">{c.metric.value}</div>
                  <div className="label mt-1 text-muted">{c.metric.label}</div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-16">
        <Container>
          <div className="label text-muted">Other capabilities</div>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-ink"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
