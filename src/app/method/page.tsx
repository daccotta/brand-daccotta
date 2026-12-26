import type { Metadata } from "next";
import { CTA, Engagements } from "@/components/blocks";
import { Container, PageHero } from "@/components/ui";
import { method } from "@/lib/content";

export const metadata: Metadata = { title: "Method" };

const detail: Record<string, string[]> = {
  Ideate: ["Free solution consultation", "Walk through how your business runs today", "Spot where the hours go", "Pick the first idea worth automating"],
  Design: ["Workflow and agent design", "Screens shaped around your team", "Success measures agreed up front", "Scope and timeline, tailored to you"],
  Build: ["Built into the tools you already use", "Weekly releases you can see", "Tested on your real work", "People stay in the loop for judgment"],
  Scale: ["Maintenance and monitoring", "Fixes and improvements", "Next workflows scaled in", "Your team trained to use it"],
};

export default function MethodPage() {
  return (
    <>
      <PageHero
        label="Method"
        title={
          <>
            Ideate. Design. Build. Scale.
          </>
        }
        intro="Four steps from idea to a system that runs your business — starting with a free consultation, and ending with a team that stays to maintain it."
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
            { v: "Free", l: "solution consultation to start" },
            { v: "Weekly", l: "release cadence" },
            { v: "Ongoing", l: "maintenance after launch" },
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
