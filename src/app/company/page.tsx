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
              Daccotta exists to close that gap. We are a small, senior team of engineers and designers who take one
              workflow at a time from manual to autonomous — and stay accountable for it in production.
            </p>
          </div>
        </Container>
      </section>

      <section className="grid-lines-dark bg-ink py-24 text-paper md:py-32">
        <Container>
          <SectionHead dark index="02" label="Principles" title="What we will always do." />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark md:grid-cols-2">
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
            title="Senior by default."
            intro="Every engagement is led by a principal engineer and staffed by people who have shipped production systems. Team profiles coming soon."
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {["Engineering", "AI & Data", "Design", "Delivery"].map((role) => (
              <div key={role} className="aspect-[4/5] rounded-3xl border border-dashed border-line bg-paper-2/50 p-6">
                <div className="flex h-full flex-col justify-between">
                  <span className="label text-muted">{role}</span>
                  <span className="label text-muted/60">Profile placeholder</span>
                </div>
              </div>
            ))}
          </div>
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
