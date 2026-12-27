/* eslint-disable @next/next/no-img-element -- static brand SVGs, no optimisation needed */
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Container } from "@/components/ui";

/* Logos are shown monochrome so four different brands sit together as one row. */
const mono = "brightness-0";

function ClientLogo({ name }: { name: string }) {
  switch (name) {
    case "Creator Engine":
      return (
        <span className="flex items-center gap-1.5">
          <img
            src="/logos/ce_mark.png"
            alt=""
            width={44}
            height={27}
            className={`h-6 w-auto ${mono}`}
          />
          <span className="text-xl font-bold tracking-tight">
            Creator Engine
          </span>
        </span>
      );
    case "MAKE / DO":
      return (
        <span className="text-xl font-extrabold tracking-[0.04em]">
          MAKE&thinsp;/&thinsp;DO
        </span>
      );
    case "Times of India":
      return (
        <img
          src="/logos/toi.svg"
          alt="The Times of India"
          width={220}
          height={16}
          className={`h-[1.15rem] w-auto ${mono}`}
        />
      );
    case "Cybership":
      return (
        <img
          src="/logos/cybership.svg"
          alt="Cybership"
          width={128}
          height={22}
          className={`h-6 w-auto ${mono}`}
        />
      );
    default:
      return <span className="text-xl font-bold">{name}</span>;
  }
}

const clientNames = [
  "Creator Engine",
  "MAKE / DO",
  "Times of India",
  "Cybership",
];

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

export function ProofBand({ stats = true }: { stats?: boolean }) {
  return (
    <div className="relative border-t border-line bg-paper/60 backdrop-blur-[2px]">
      {/* Numbers + partners */}
      <div>
        <Container>
          <div className="grid grid-cols-3 border-x border-line md:grid-cols-12">
            {stats && statItems.map((s, i) => (
              <div
                key={s.label}
                className={`border-line px-6 py-5 md:col-span-2 ${i < 2 ? "border-r" : "md:border-r"}`}
              >
                <div className="text-4xl font-medium tracking-tight md:text-5xl">
                  <NumberTicker value={s.value} />
                  <span className="text-signal">{s.suffix}</span>
                </div>
                <div className="label mt-2 text-[0.62rem] text-muted">
                  {s.label}
                </div>
              </div>
            ))}
            <div className={`col-span-3 flex flex-col justify-center gap-4 px-6 py-6 ${stats ? "border-t border-line md:col-span-6 md:border-t-0" : "md:col-span-12"}`}>
              <span className="label text-ink">
                Partners &amp; programmes
              </span>
              <ul className="flex flex-wrap items-center gap-x-9 gap-y-4">
                {partnerLogos.map((p) => (
                  <li key={p.name} className="group flex items-center gap-2.5">
                    <img
                      src={p.src}
                      alt=""
                      width={22}
                      height={22}
                      className="h-7 w-7 transition group-hover:scale-110"
                    />
                    <span className="text-xl font-bold tracking-tight">
                      {p.name}
                    </span>
                  </li>
                ))}
                <li className="text-xl font-bold tracking-tight">
                  Hermes
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Where individual team members have worked. */}
      <div className="border-t border-line">
        <Container>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-x border-line px-6 py-6 text-ink opacity-85 transition-opacity duration-500 hover:opacity-100">
            <span className="label text-ink">
              Team members from
            </span>
            {clientNames.map((c) => (
              <span key={c} className="flex items-center">
                <ClientLogo name={c} />
              </span>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
