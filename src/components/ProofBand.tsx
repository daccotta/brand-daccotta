/* eslint-disable @next/next/no-img-element -- static brand SVGs, no optimisation needed */
import { Marquee } from "@/components/magicui/marquee";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Container } from "@/components/ui";
import { stack } from "@/lib/content";

/* Logos are shown monochrome so four different brands sit together as one row. */
const mono = "brightness-0";

function ClientLogo({ name }: { name: string }) {
  switch (name) {
    case "Creator Engine":
      return (
        <span className="flex items-center gap-1.5">
          <img src="/logos/ce_mark.png" alt="" width={44} height={27} className={`h-3.5 w-auto ${mono}`} />
          <span className="text-[0.8rem] font-semibold tracking-tight">Creator Engine</span>
        </span>
      );
    case "MAKE / DO":
      return (
        <span className="text-[0.8rem] font-bold tracking-[0.04em]">MAKE&thinsp;/&thinsp;DO</span>
      );
    case "Times of India":
      return <img src="/logos/toi.svg" alt="The Times of India" width={220} height={16} className={`h-2.5 w-auto ${mono}`} />;
    case "Cybership":
      return <img src="/logos/cybership.svg" alt="Cybership" width={128} height={22} className={`h-3 w-auto ${mono}`} />;
    default:
      return <span className="text-[0.8rem] font-semibold">{name}</span>;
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
      {/* Numbers + partners */}
      <div>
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

      {/* Quiet line — where individual team members have worked. Deliberately understated. */}
      <div className="border-t border-line">
        <Container>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-x border-line px-6 py-3 text-ink opacity-45 transition-opacity duration-500 hover:opacity-80">
            <span className="label text-[0.58rem] text-muted">Team members from</span>
            {clientNames.map((c) => (
              <span key={c} className="flex items-center">
                <ClientLogo name={c} />
              </span>
            ))}
          </div>
        </Container>
      </div>

      {/* Stack marquee (Magic UI) */}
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
