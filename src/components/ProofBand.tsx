/* eslint-disable @next/next/no-img-element -- static brand SVGs, no optimisation needed */
import { Marquee } from "@/components/magicui/marquee";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Container } from "@/components/ui";
import { stack } from "@/lib/content";

/* Logos are shown monochrome so four different brands sit together as one row. */
const mono = "opacity-55 brightness-0 transition-opacity duration-300 group-hover:opacity-100";

function ClientLogo({ name }: { name: string }) {
  switch (name) {
    case "Creator Engine":
      return (
        <span className="flex items-center gap-2.5">
          <img src="/logos/ce_mark.png" alt="" width={44} height={27} className={`h-6 w-auto ${mono}`} />
          <span className="text-lg font-semibold tracking-tight text-ink/55 transition-colors group-hover:text-ink">
            Creator Engine
          </span>
        </span>
      );
    case "MAKE / DO":
      return (
        <span className="text-xl font-bold tracking-[0.04em] text-ink/55 transition-colors group-hover:text-ink">
          MAKE&thinsp;/&thinsp;DO
        </span>
      );
    case "Times of India":
      return <img src="/logos/toi.svg" alt="The Times of India" width={220} height={16} className={`h-4 w-auto ${mono}`} />;
    case "Cybership":
      return <img src="/logos/cybership.svg" alt="Cybership" width={128} height={22} className={`h-5 w-auto ${mono}`} />;
    default:
      return <span className="text-lg font-semibold">{name}</span>;
  }
}

const clientNames = ["Creator Engine", "MAKE / DO", "Times of India", "Cybership"];

const partnerLogos = [
  { name: "Anthropic", src: "/logos/anthropic.svg" },
  { name: "OpenAI", src: "/logos/openai.svg" },
  { name: "Microsoft for Startups", src: "/logos/microsoft.svg" },
];

const statItems = [
  { value: 11, suffix: "+", label: "Projects shipped" },
  { value: 20, suffix: "+", label: "People on the team" },
  { value: 4, suffix: "", label: "Countries · DE US CA IN" },
];

export function ProofBand() {
  return (
    <div className="relative border-t border-line bg-paper/60 backdrop-blur-[2px]">
      {/* Row 1 — clients */}
      <Container>
        <div className="grid grid-cols-2 border-x border-line md:grid-cols-5">
          <div className="col-span-2 flex flex-col justify-center gap-2 border-b border-line px-6 py-6 md:col-span-1 md:border-b-0 md:border-r">
            <span className="label text-signal">● Proof</span>
            <span className="label text-muted">Our team has built for</span>
          </div>
          {clientNames.map((c, i) => (
            <div
              key={c}
              className={`group flex h-28 items-center justify-center px-6 transition-colors hover:bg-paper-2/70 ${
                i < clientNames.length - 1 ? "md:border-r" : ""
              } ${i % 2 === 0 ? "border-r md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} border-line`}
            >
              <ClientLogo name={c} />
            </div>
          ))}
        </div>
      </Container>

      {/* Row 2 — numbers + partners */}
      <div className="border-t border-line">
        <Container>
          <div className="grid grid-cols-3 border-x border-line md:grid-cols-12">
            {statItems.map((s, i) => (
              <div key={s.label} className={`border-line px-6 py-6 md:col-span-2 ${i < 2 ? "border-r" : "md:border-r"}`}>
                <div className="text-4xl font-medium tracking-tight md:text-5xl">
                  <NumberTicker value={s.value} />
                  <span className="text-signal">{s.suffix}</span>
                </div>
                <div className="label mt-2 text-[0.62rem] text-muted">{s.label}</div>
              </div>
            ))}
            <div className="col-span-3 flex flex-col justify-center gap-4 border-t border-line px-6 py-6 md:col-span-6 md:border-t-0">
              <span className="label text-muted">Partners &amp; programmes</span>
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {partnerLogos.map((p) => (
                  <li key={p.name} className="group flex items-center gap-2.5">
                    <img src={p.src} alt="" width={22} height={22} className="h-5 w-5 opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" />
                    <span className="text-[0.95rem] font-medium tracking-tight">{p.name}</span>
                  </li>
                ))}
                <li className="text-[0.95rem] font-medium tracking-tight">Hermes</li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Row 3 — stack marquee (Magic UI) */}
      <div className="relative border-t border-line">
        <Marquee pauseOnHover className="py-4 [--duration:45s] [--gap:3rem]">
          {stack.map((t) => (
            <span key={t} className="label flex items-center gap-12 text-muted">
              {t}
              <span className="text-signal">✦</span>
            </span>
          ))}
        </Marquee>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-paper to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-paper to-transparent" />
      </div>
    </div>
  );
}
