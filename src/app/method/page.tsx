import type { Metadata } from "next";
import { CTA, Engagements } from "@/components/blocks";
import { Container, PageHero } from "@/components/ui";
import { method } from "@/lib/content";

export const metadata: Metadata = { title: "Method" };

const detail: Record<string, string[]> = {
  Map: ["Shadow the team for two to three days", "Trace every hand-off and system touch", "Score workflows by hours, risk and payback", "Agree the first target and its success number"],
  Ship: ["Working agent against real systems by week two", "Human-in-the-loop review for every edge case", "Evaluation suite written before features", "Release every week, demo every Friday"],
  Run: ["24/7 monitoring and alerting", "Weekly evaluation and drift checks", "Cost and latency budgets held", "Incident response with named owners"],
  Compound: ["Quarterly results review", "Shared components reused across agents", "Next targets chosen from live data", "Your team trained to own more each quarter"],
};

export default function MethodPage() {
  return (
    <>
      <PageHero
        label="Method"
        title={
          <>
            Map. Ship. Run. Compound.
          </>
        }
        intro="A method built for agents, not slide decks: short loops, real systems, and a team that stays to operate what it ships."
      />
      <section className="py-16 md:py-24">
        <Container>
          <ol className="relative">
            {method.map((m) => (
              <li key={m.name} className="grid gap-8 border-t border-line py-14 md:grid-cols-12">
                <div className="md:col-span-2">
                  <span className="display text-7xl text-signal">{m.index}</span>
                </div>
                <div className="md:col-span-5">
                  <div className="label text-muted">{m.time}</div>
                  <h2 className="display mt-3 text-6xl md:text-7xl">{m.name}</h2>
                  <p className="mt-6 max-w-md text-lg text-muted">{m.body}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 md:col-span-5">
                  {detail[m.name].map((d) => (
                    <li key={d} className="rounded-2xl border border-line bg-paper p-5">
                      <span className="text-signal">✦</span>
                      <p className="mt-4">{d}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="grid-lines-dark bg-ink py-24 text-paper">
        <Container className="grid gap-10 md:grid-cols-3">
          {[
            { v: "2 wks", l: "to a working agent" },
            { v: "Weekly", l: "release cadence" },
            { v: "1", l: "accountable lead per engagement" },
          ].map((x) => (
            <div key={x.l} className="border-t border-line-dark pt-6">
              <div className="display text-7xl">{x.v}</div>
              <div className="label mt-3 text-paper/50">{x.l}</div>
            </div>
          ))}
        </Container>
      </section>
      <Engagements index="05" />
      <CTA />
    </>
  );
}
