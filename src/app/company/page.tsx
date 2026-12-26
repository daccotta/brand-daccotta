import type { Metadata } from "next";
import { CTA } from "@/components/blocks";
import { Button, Container, PageHero, SectionHead } from "@/components/ui";
import { principles } from "@/lib/content";

export const metadata: Metadata = { title: "Company" };

export default function CompanyPage() {
  return (
    <>
      <PageHero
        label="Company"
        title={
          <>
            An implementation company
            <br />
            <span className="text-muted">for the agentic era.</span>
          </>
        }
      />
      <section className="py-24 md:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="label text-muted md:col-span-3">
            <span className="text-signal">01</span> / Why we exist
          </div>
          <div className="space-y-8 text-2xl leading-snug tracking-tight md:col-span-8 md:text-3xl">
            <p>
              Every company will run on agents. Very few have the people to build them, and fewer still have anyone to
              run them once they ship.
            </p>
            <p className="text-muted">
              Daccotta exists to close that gap — especially for startups and businesses without a tech team. We take
              one workflow at a time from manual to automated, and stay to maintain it.
            </p>
          </div>
        </Container>
      </section>

      <section className="grid-lines-dark bg-ink py-24 text-paper md:py-32">
        <Container>
          <SectionHead dark index="02" label="Principles" title="What we will always do." />
          <div data-reveal-stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-2">
            {principles.map((p, i) => (
              <div key={p.name} className="bg-ink-2 p-8">
                <span className="label text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-3xl font-medium tracking-tight">{p.name}</h3>
                <p className="mt-3 max-w-md text-paper/60">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <SectionHead
            index="03"
            label="Team"
            title={
              <>
                Team Daccotta.
                <br />
                <span className="text-muted">20+ builders, one accountable team.</span>
              </>
            }
            intro="Engineers, designers and automation specialists who have shipped 11+ projects for clients across four countries."
          />
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="label text-muted">
              <span className="text-signal">04</span> / Join us
            </div>
            <h2 className="display mt-4 text-5xl md:text-7xl">We are hiring builders.</h2>
          </div>
          <Button href="/careers">Open roles</Button>
        </Container>
      </section>
      <CTA />
    </>
  );
}
