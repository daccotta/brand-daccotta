import Link from "next/link";
import {
  CTA,
  Engagements,
  MethodSection,
  ServicesGrid,
  StackStrip,
  WorkList,
} from "@/components/blocks";
import { OpsFeed } from "@/components/OpsFeed";
import { CountUp, LiveClock, TiltFloat } from "@/components/motion";
import { Button, Container, SectionHead } from "@/components/ui";
import {
  clients,
  countries,
  departments,
  partners,
  posts,
  principles,
  stats,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-lines relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-signal/20 blur-[140px]"
        />
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="dot-grid grid-drift absolute -inset-x-0 -top-[22px] bottom-0" />
          </div>
          {/* Viewfinder HUD */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-5 bottom-8 top-28 hidden md:block md:inset-x-10"
          >
            <span className="corner left-0 top-0 border-l-2 border-t-2" />
            <span className="corner right-0 top-0 border-r-2 border-t-2" />
            <span className="corner bottom-0 left-0 border-b-2 border-l-2" />
            <span className="corner bottom-0 right-0 border-b-2 border-r-2" />
            <span className="label absolute left-8 top-0 -translate-y-1/2 bg-paper px-2 text-[0.62rem] text-ink">
              <span className="pulse-dot mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
              {"// OPS_FEED — LIVE"}
            </span>
            <LiveClock className="label absolute bottom-0 left-8 translate-y-1/2 bg-paper px-2 text-[0.62rem] text-ink" />
            <span className="label absolute bottom-0 right-8 translate-y-1/2 bg-paper px-2 text-[0.62rem] text-ink">
              DACCOTTA.OPS · BUILT BY OPERATORS
            </span>
          </div>
          <Container className="relative pb-16 pt-36 md:pb-24 md:pt-44">
            <div className="grid items-end gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="label inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3 py-1.5 text-muted backdrop-blur">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
                  <span className="typed">Agentic implementation company</span>
                  <span className="cursor" aria-hidden />
                </div>
                <h1
                  className="display mt-8 text-[3.4rem] sm:text-7xl md:text-8xl xl:text-[7.25rem]"
                  aria-label="Ideate. Design. Build. Scale."
                >
                  {["Ideate.", "Design."].map((w, i) => (
                    <span key={w} aria-hidden className="rise-mask mr-[0.22em]">
                      <span
                        className="rise"
                        style={{ animationDelay: `${0.15 + i * 0.12}s` }}
                      >
                        {w}
                      </span>
                    </span>
                  ))}
                  <br />
                  <span aria-hidden className="rise-mask mr-[0.22em]">
                    <span className="rise" style={{ animationDelay: "0.39s" }}>
                      Build.
                    </span>
                  </span>
                  <span aria-hidden className="rise-mask">
                    <span className="rise-shiny">Scale.</span>
                  </span>
                </h1>
                <p
                  data-reveal
                  className="mt-8 max-w-xl text-lg text-muted md:text-xl"
                >
                  Daccotta turns the busywork of startups and growing businesses
                  into AI automations, apps and integrations that run on their
                  own — and we maintain them after launch.
                </p>
                <div data-reveal className="mt-10 flex flex-wrap gap-3">
                  <Button href="/contact">Book a free consultation</Button>
                  <Button href="/method" variant="ghost">
                    How we work
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <TiltFloat>
                  <OpsFeed />
                </TiltFloat>
              </div>
            </div>
          </Container>
        </div>
        <div className="relative border-t border-line">
          <Container className="grid gap-8 py-8 md:grid-cols-12 md:items-center">
            <div className="label text-muted md:col-span-2">
              Our team has built for
            </div>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-3 md:col-span-6">
              {clients.map((c) => (
                <li
                  key={c}
                  className="text-xl font-semibold tracking-tight text-ink/70 md:text-2xl"
                >
                  {c}
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-3 gap-4 md:col-span-4 md:border-l md:border-line md:pl-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="label order-2 text-[0.6rem] text-muted">
                    {s.label}
                  </dt>
                  <dd className="text-3xl font-medium tracking-tight tabular-nums">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
        <div className="label relative">
          <StackStrip />
        </div>
      </section>

      {/* Problem */}
      <section className="py-24 md:py-32">
        <Container>
          <SectionHead
            index="01"
            label="The gap"
            title={
              <>
                Your business runs on you.
                <br />
                <span className="text-muted">It should run on systems.</span>
              </>
            }
          />
          <div
            data-reveal-stagger
            className="mt-16 grid gap-5 md:grid-cols-3 md:pl-[25%]"
          >
            {[
              {
                k: "Busywork",
                v: "Bookings, follow-ups, briefs and invoices handled by hand, every single day.",
              },
              {
                k: "No tech team",
                v: "You know AI could help, but there is no one in-house to build or run it.",
              },
              {
                k: "Handover",
                v: "Freelancers who ship, invoice and leave you holding a system nobody maintains.",
              },
            ].map((x) => (
              <div key={x.k} className="border-t border-ink pt-5">
                <div className="label text-signal">{x.k}</div>
                <p className="mt-3 text-lg">{x.v}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ServicesGrid index="02" />
      <MethodSection index="03" />
      <WorkList index="04" limit={4} />

      {/* Agents by department */}
      <section className="border-y border-line bg-paper-2/50 py-24 md:py-32">
        <Container>
          <SectionHead
            index="05"
            label="Who we work with"
            title={
              <>
                Built for businesses without a tech team.{" "}
                <span className="text-muted">
                  And startups that need one fast.
                </span>
              </>
            }
          />
          <div
            data-reveal-stagger
            className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          >
            {departments.map((d, i) => (
              <div key={d.name} className="bg-paper p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-medium tracking-tight">
                    {d.name}
                  </h3>
                  <span className="label text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 space-y-2">
                  {d.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Engagements index="06" />

      {/* Partners */}
      <section className="border-t border-line py-16">
        <Container className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="label text-muted md:col-span-3">
            <span className="text-signal">●</span> Partners &amp; programmes
          </div>
          <ul className="flex flex-wrap gap-x-12 gap-y-4 md:col-span-6">
            {partners.map((p) => (
              <li key={p} className="text-2xl font-medium tracking-tight">
                {p}
              </li>
            ))}
          </ul>
          <p className="label text-muted md:col-span-3 md:text-right">
            Clients in {countries.join(" · ")}
          </p>
        </Container>
      </section>

      {/* Principles */}
      <section className="grid-lines-dark bg-ink py-24 text-paper md:py-32">
        <Container>
          <SectionHead
            dark
            index="07"
            label="Principles"
            title="How we hold ourselves accountable."
          />
          <div
            data-reveal-stagger
            className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-4"
          >
            {principles.map((p, i) => (
              <div key={p.name} className="bg-ink-2 p-7">
                <span className="label text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-10 text-2xl font-medium tracking-tight">
                  {p.name}
                </h3>
                <p className="mt-3 text-paper/60">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Insights */}
      <section className="py-24 md:py-32">
        <Container>
          <SectionHead
            index="08"
            label="Field notes"
            title="What we are learning in production."
          />
          <div data-reveal-stagger className="mt-16 grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-line p-7 transition-colors hover:border-ink"
              >
                <div className="label flex justify-between text-muted">
                  <span>{p.tag}</span>
                  <span>{p.date}</span>
                </div>
                <div className="mt-16">
                  <h3 className="text-2xl font-medium tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-muted">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
