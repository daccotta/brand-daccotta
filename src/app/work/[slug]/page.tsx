import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/blocks";
import { Container, SampleTag } from "@/components/ui";
import { cases } from "@/lib/content";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = cases.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function CasePage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();
  const idx = cases.findIndex((x) => x.slug === slug);
  const next = cases[(idx + 1) % cases.length];

  return (
    <>
      <section className="grid-lines border-b border-line">
        <Container className="pb-16 pt-36 md:pb-24 md:pt-44">
          <div className="flex items-center gap-4">
            <Link href="/work" className="label text-muted hover:text-ink">
              ← All work
            </Link>
            {c.sample && <SampleTag />}
          </div>
          <div className="label mt-10 text-signal">
            {c.sector} · {c.service}
          </div>
          <h1 className="display mt-6 max-w-5xl text-5xl md:text-8xl">{c.title}</h1>
          <p className="mt-8 max-w-2xl text-xl text-muted">{c.summary}</p>
          <dl className="mt-10 grid max-w-3xl gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="label text-muted">Client</dt>
              <dd className="mt-2 text-lg font-medium">{c.client}</dd>
            </div>
            <div>
              <dt className="label text-muted">When</dt>
              <dd className="mt-2 text-lg font-medium">{c.period}</dd>
            </div>
            <div>
              <dt className="label text-muted">Our role</dt>
              <dd className="mt-2 text-sm text-muted">{c.context}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container>
          <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {c.results.map((r) => (
              <div key={r.label} className="py-12 md:px-8 md:first:pl-0">
                <div className="display text-7xl text-signal md:text-8xl">{r.value}</div>
                <div className="label mt-3 text-muted">{r.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="label text-muted">
              <span className="text-signal">01</span> / Challenge
            </div>
            <p className="mt-6 text-3xl leading-tight tracking-tight">{c.challenge}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="label text-muted">
              <span className="text-signal">02</span> / Approach
            </div>
            <ol className="mt-6 space-y-0">
              {c.approach.map((a, i) => (
                <li key={a} className="flex gap-6 border-t border-line py-5 text-lg">
                  <span className="label pt-1 text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {c.deepDive && (
        <section className="border-t border-line bg-paper-2/60 py-24">
          <Container>
            <div className="label text-muted">
              <span className="text-signal">03</span> / What broke, and how we fixed it
            </div>
            <div data-reveal-stagger className="mt-10 grid gap-5 md:grid-cols-3">
              {c.deepDive.map((d) => (
                <article key={d.title} className="rounded-3xl border border-line bg-paper p-7">
                  <h3 className="text-xl font-medium tracking-tight">{d.title}</h3>
                  <p className="mt-4 text-muted">{d.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-16">
        <Container className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="label text-muted md:col-span-3">
            <span className="text-signal">{c.deepDive ? "04" : "03"}</span> / Stack
          </div>
          <ul className="flex flex-wrap gap-2 md:col-span-9">
            {c.stack.map((t) => (
              <li key={t} className="label rounded-full border border-line px-3 py-1.5 text-ink">
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col justify-between gap-6 rounded-3xl bg-ink p-8 text-paper md:flex-row md:items-end md:p-12"
          >
            <div>
              <div className="label text-paper/50">Next case</div>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight md:text-5xl">{next.title}</h2>
            </div>
            <span className="text-5xl text-signal transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </Container>
      </section>
      <CTA />
    </>
  );
}
