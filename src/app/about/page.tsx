import type { Metadata } from "next";
import { MusicPlayer } from "@/components/MusicPlayer";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { ProofBand } from "@/components/ProofBand";
import { Frame, FromTo } from "@/components/sections";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

const numbers = [
  { value: 11, suffix: "+", label: "Projects shipped" },
  { value: 20, suffix: "+", label: "People on the team" },
  { value: 4, suffix: "", label: "Countries" },
  { value: 0, prefix: "$", suffix: "", label: "To start" },
];

const disclosed = [
  { id: "01", sector: "Sustainability", from: "0", to: "3 flows", window: "10 weeks", name: "gudswap" },
];

const classified = ["02", "03", "04"];

export default function AboutPage() {
  return (
    <>
      <section className="grid-lines">
        <Container className="pb-16 pt-32 md:pt-40">
          <Frame left="// CAM_03 / ABOUT_FILE" right="// CLEARANCE: OPEN">
            <h1 className="mt-14 max-w-5xl text-[2.6rem] font-light leading-[1.04] tracking-[-0.02em] sm:text-6xl md:text-7xl lg:text-[5.4rem]">
              The company that turns manual work into{" "}
              <span className="font-semibold">systems that run themselves</span>
              <span className="text-signal">.</span>
            </h1>
            <div className="mt-12 max-w-2xl space-y-5 text-lg text-muted md:text-xl">
              <p>Every system starts as one workflow, mapped with you in a $0 consultation.</p>
              <p>
                We build it, run it and keep making it better, so your team grows the business instead of
                running it by hand.
              </p>
            </div>
            <MusicPlayer className="mt-12 md:absolute md:bottom-10 md:right-16 md:mt-0" />
          </Frame>
        </Container>
      </section>

      <section className="border-y border-line">
        <Container>
          <div className="grid grid-cols-2 border-x border-line md:grid-cols-4">
            {numbers.map((n, i) => (
              <div
                key={n.label}
                className={`border-line px-6 py-10 ${i % 2 === 0 ? "border-r" : "md:border-r"} ${i < 2 ? "border-b md:border-b-0" : ""} md:last:border-r-0`}
              >
                <div className="display text-6xl md:text-7xl">
                  {n.prefix && <span>{n.prefix}</span>}
                  <NumberTicker value={n.value} />
                  <span className="text-signal">{n.suffix}</span>
                </div>
                <div className="label mt-3 text-muted">{n.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <div className="label flex flex-wrap justify-between gap-3 text-muted">
            <span>{"// SHIPPED_SYSTEMS"}</span>
            <span>
              <span className="text-ink">11</span> + shipped
            </span>
          </div>
          <h2 data-reveal className="display mt-8 text-6xl md:text-[8rem]">
            From <FromTo from="0" to="live" />
            <br />
            <span className="text-muted">in weeks.</span>
          </h2>

          <div data-reveal-stagger className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-4">
            {disclosed.map((p) => (
              <div key={p.id} className="flex min-h-72 flex-col justify-between bg-paper p-6">
                <div className="label flex justify-between text-muted">
                  <span>{`// SYSTEM_${p.id}`}</span>
                  <span className="flex items-center gap-1.5 text-ok">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> running
                  </span>
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">{p.name}</div>
                  <div className="label mt-1 text-muted">{p.sector}</div>
                  <div className="display mt-6 text-4xl">
                    <FromTo from={p.from} to={p.to} />
                  </div>
                  <div className="label mt-2 text-muted">window · {p.window}</div>
                </div>
              </div>
            ))}
            {classified.map((id) => (
              <div key={id} className="flex min-h-72 flex-col justify-between bg-paper-2 p-6">
                <div className="label flex justify-between text-muted">
                  <span>{`// SYSTEM_${id}`}</span>
                  <span>under NDA</span>
                </div>
                <div className="label space-y-2 text-muted">
                  <div className="text-ink">▓▓ classified ▓▓</div>
                  <div>{"// err_403 clearance_required"}</div>
                  <div>trajectory ▓▓▓▓ → ▓▓▓▓▓</div>
                </div>
              </div>
            ))}
          </div>
          <p className="label mt-6 text-muted">+ more running under NDA. Names withheld.</p>
        </Container>
      </section>

      <ProofBand stats={false} />

      <section className="grid-lines py-24 md:py-32">
        <Container>
          <Frame left="// OPEN_INVITATION" right="// EOF">
            <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <h2 className="display text-6xl md:text-8xl">
                  Come build
                  <br />
                  <span className="text-signal">with us.</span>
                </h2>
                <p className="mt-6 max-w-md text-lg text-muted">
                  If you have read this far, you already think like one of us. The door is open.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/careers">Join the team →</Button>
                <Button href="/contact" variant="ghost">
                  Book a $0 consultation
                </Button>
              </div>
            </div>
          </Frame>
        </Container>
      </section>
    </>
  );
}
