import type { Metadata } from "next";
import { Frame } from "@/components/sections";
import { Button, Container } from "@/components/ui";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <section className="grid-lines">
        <Container className="pb-10 pt-32 md:pt-40">
          <Frame left="// CAM_04 / FAQ_FILE" right="// CLEARANCE: OPEN">
            <h1 className="mt-14 text-[2.8rem] font-light leading-[1.05] tracking-[-0.02em] sm:text-6xl md:text-[5.2rem]">
              Questions, <span className="font-semibold">answered</span>
              <span className="text-signal">.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted md:text-xl">
              What we do, how we work, and what happens after launch.
            </p>
          </Frame>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="label flex justify-between border-b border-line pb-4 text-muted">
            <span>{"// COMMON_QUESTIONS"}</span>
            <span>
              <span className="text-ink">{faqs.length}</span> entries
            </span>
          </div>
          <div data-reveal-stagger>
            {faqs.map((f, i) => (
              <details key={f.q} className="faq group border-b border-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-6 py-7 md:gap-10">
                  <span className="label w-8 shrink-0 text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-2xl font-semibold tracking-tight transition-transform group-hover:translate-x-1 md:text-4xl">
                    {f.q}
                  </span>
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-2xl transition-transform duration-300 group-open:rotate-45 group-open:border-ink"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-8 pl-14 text-lg text-muted md:pl-[4.5rem] md:text-xl">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="grid-lines border-t border-line py-24">
        <Container>
          <Frame left="// STILL_CURIOUS" right="// EOF">
            <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <h2 className="display text-6xl md:text-8xl">Didn&apos;t find it?</h2>
                <p className="mt-6 max-w-md text-lg text-muted">
                  Ask us directly at {site.email}, or skip the questions and start building.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/contact">Book a $0 consultation</Button>
                <Button href="/careers" variant="ghost">
                  Join the team →
                </Button>
              </div>
            </div>
          </Frame>
        </Container>
      </section>
    </>
  );
}
