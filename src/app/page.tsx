import Link from "next/link";
import { IntegrationsHub } from "@/components/IntegrationsHub";
import { LiveClock } from "@/components/motion";
import { ProofBand } from "@/components/ProofBand";
import { FromTo, KeepRunning, Stories } from "@/components/sections";
import { Button, Container } from "@/components/ui";
import { method, services } from "@/lib/content";

const methodLines: Record<string, string> = {
  Ideate: "$0 consultation",
  Design: "Scoped to you",
  Build: "Shipped weekly",
  Scale: "We stay after launch",
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-lines relative flex min-h-[100svh] flex-col overflow-hidden">
        <div
          aria-hidden
          className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-signal/20 blur-[140px]"
        />
        <div className="relative flex flex-1 flex-col justify-center">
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
              {"// CAM_01 · DACCOTTA_HQ"}
            </span>
            <LiveClock className="label absolute bottom-0 left-8 translate-y-1/2 bg-paper px-2 text-[0.62rem] text-ink" />
            <span className="label absolute bottom-0 right-8 translate-y-1/2 bg-paper px-2 text-[0.62rem] text-ink">
              DACCOTTA.OPS · BUILT BY OPERATORS
            </span>
          </div>
          <Container className="relative w-full pb-16 pt-32 md:pb-20 md:pt-36">
            <div className="grid items-end gap-14 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <div className="label inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3 py-1.5 text-muted backdrop-blur">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
                  <span className="typed">Agentic implementation company</span>
                  <span className="cursor" aria-hidden />
                </div>
                <h1
                  className="display mt-8 text-[3.4rem] sm:text-7xl md:text-8xl xl:text-[7.5rem]"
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
                  className="mt-8 max-w-md text-lg text-muted md:text-xl"
                >
                  AI automations, apps and integrations that run your business.
                  Built and maintained by us.
                </p>
                <div data-reveal className="mt-10 flex flex-wrap gap-3">
                  <Button href="/contact">Book a $0 consultation</Button>
                  <Button href="/work" variant="ghost">
                    See the work
                  </Button>
                </div>
              </div>
              <div data-reveal className="hidden lg:col-span-3 lg:block">
                <div className="label text-muted">{"// TYPICAL_BUILD"}</div>
                <div className="display mt-3 text-5xl">
                  <FromTo from="0" to="live" />
                </div>
                <div className="label mt-2 text-muted">in 6 weeks · then we run it</div>
              </div>
            </div>
          </Container>
        </div>
        <ProofBand />
      </section>

      {/* What we build */}
      <section className="py-24 md:py-32">
        <Container>
          <div
            data-reveal
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <h2 className="display text-6xl md:text-[8.5rem]">
              What we build.
            </h2>
            <Link href="/services" className="label text-muted hover:text-ink">
              All services →
            </Link>
          </div>
          <div
            data-reveal-stagger
            className="mt-14 grid gap-4 md:grid-cols-4 md:grid-rows-2"
          >
            {services.slice(0, 5).map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 transition-all duration-300 hover:-translate-y-1 ${
                  i === 0
                    ? "min-h-[22rem] bg-ink text-paper md:col-span-2 md:row-span-2 md:p-10"
                    : "min-h-[11rem] border border-line bg-paper hover:border-ink"
                }`}
              >
                {i === 0 && (
                  <div
                    aria-hidden
                    className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-signal/40 blur-[110px] transition-opacity duration-500 group-hover:opacity-100 md:opacity-70"
                  />
                )}
                <div className="relative flex items-center justify-between">
                  <span
                    className={`label ${i === 0 ? "text-signal" : "text-muted"}`}
                  >
                    {i === 0 ? "● Our speciality" : s.index}
                  </span>
                  <span className="text-2xl text-signal transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
                <div className="relative">
                  <h3
                    className={`font-semibold tracking-[-0.04em] ${
                      i === 0
                        ? "text-6xl leading-[0.9] md:text-8xl"
                        : "text-3xl leading-none md:text-4xl"
                    }`}
                  >
                    {i === 0 ? (
                      <>
                        AI
                        <br />
                        Automation
                      </>
                    ) : (
                      s.name.replace(" & LLM Apps", "")
                    )}
                  </h3>
                  <p
                    className={`mt-3 ${i === 0 ? "max-w-sm text-lg text-paper/60" : "text-sm text-muted"}`}
                  >
                    {s.short}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="label mt-6 text-muted">
            + Hardware &amp; IoT, delivered with partners
          </p>
        </Container>
      </section>

      {/* Integrations */}
      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-6xl md:text-[8rem]">
              Plugs into
              <br />
              your stack.
            </h2>
            <p className="label max-w-xs text-muted">
              {"// We wire AI into the tools you already run. No rip and replace."}
            </p>
          </div>
          <div data-reveal className="mt-10">
            <IntegrationsHub />
          </div>
        </Container>
      </section>

      <KeepRunning />

      <Stories />

      {/* How we work */}
      <section className="grid-lines relative overflow-hidden py-24 md:py-32">
        <div
          aria-hidden
          className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-signal/15 blur-[140px]"
        />
        <Container className="relative">
          <div data-reveal className="label text-muted">
            <span className="text-signal">●</span> How we work
          </div>
          <ol
            data-reveal-stagger
            className="mt-10 grid border-t border-line md:grid-cols-4"
          >
            {method.map((m, i) => (
              <li
                key={m.name}
                className="group border-b border-line py-10 md:border-b-0 md:border-r md:px-6 md:py-14 md:first:pl-0 md:last:border-r-0"
              >
                <span className="label text-muted">0{i + 1}</span>
                <div className="display mt-6 text-6xl transition-colors duration-300 group-hover:text-signal lg:text-7xl xl:text-8xl">
                  {m.name}.
                </div>
                <p className="mt-4 text-muted">
                  {methodLines[m.name] ?? ""}
                </p>
              </li>
            ))}
          </ol>
          <div
            data-reveal
            className="mt-20 flex flex-col justify-between gap-10 border-t border-line pt-14 md:mt-28 md:flex-row md:items-end"
          >
            <h2 className="display max-w-3xl text-5xl md:text-8xl">
              Tell us the work you{" "}
              <span className="text-signal">want gone.</span>
            </h2>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href="/contact">
                Book a $0 consultation
              </Button>
              <Button href="/work" variant="ghost">
                See the work
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
