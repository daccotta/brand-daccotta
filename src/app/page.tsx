import Link from "next/link";
import { CTA, Engagements, MethodSection, ServicesGrid, StackStrip, WorkList } from "@/components/blocks";
import { OpsFeed } from "@/components/OpsFeed";
import { Button, Container, SectionHead } from "@/components/ui";
import { departments, posts, principles } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-lines relative overflow-hidden">
        <div aria-hidden className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-signal/20 blur-[140px]" />
        <Container className="relative pb-16 pt-36 md:pb-24 md:pt-44">
          <div className="grid items-end gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="label inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3 py-1.5 text-muted backdrop-blur">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
                Agentic implementation company
              </div>
              <h1 className="display mt-8 text-[3.4rem] sm:text-7xl md:text-8xl xl:text-[7.5rem]">
                We build the agents that <span className="text-signal">run</span> your business.
              </h1>
              <p className="mt-8 max-w-xl text-lg text-muted md:text-xl">
                Daccotta designs, ships and operates AI automations, apps and integrations. Engineers who own the outcome
                — in production in weeks, improving every week after.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact">Start a project</Button>
                <Button href="/method" variant="ghost">
                  How we work
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <OpsFeed />
            </div>
          </div>
        </Container>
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
                You bought the AI tools.
                <br />
                <span className="text-muted">The work still runs on people copying between tabs.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-5 md:grid-cols-3 md:pl-[25%]">
            {[
              { k: "Pilots", v: "Demos that never reached production, because no one owned the last mile." },
              { k: "Tools", v: "Licences for copilots your team opens twice and forgets." },
              { k: "Handover", v: "Agencies that ship, invoice and leave you holding a system nobody runs." },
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
            label="Where agents work"
            title={
              <>
                An agent for every department. <span className="text-muted">A human owner for every agent.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((d, i) => (
              <div key={d.name} className="bg-paper p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-medium tracking-tight">{d.name}</h3>
                  <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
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

      {/* Principles */}
      <section className="grid-lines-dark bg-ink py-24 text-paper md:py-32">
        <Container>
          <SectionHead dark index="07" label="Principles" title="How we hold ourselves accountable." />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-4">
            {principles.map((p, i) => (
              <div key={p.name} className="bg-ink-2 p-7">
                <span className="label text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-2xl font-medium tracking-tight">{p.name}</h3>
                <p className="mt-3 text-paper/60">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Insights */}
      <section className="py-24 md:py-32">
        <Container>
          <SectionHead index="08" label="Field notes" title="What we are learning in production." />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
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
                  <h3 className="text-2xl font-medium tracking-tight">{p.title}</h3>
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
