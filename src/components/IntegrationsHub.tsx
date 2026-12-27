/* eslint-disable @next/next/no-img-element -- static brand SVGs */
import { integrations } from "@/lib/content";
import { PlaneMark } from "./ui";

// Layout in a 1000 × 560 box: hub in the middle, tools around it.
const HUB = { x: 500, y: 280 };
const SPOTS = [
  { x: 130, y: 100 },
  { x: 375, y: 70 },
  { x: 625, y: 70 },
  { x: 870, y: 100 },
  { x: 220, y: 330 },
  { x: 780, y: 330 },
  { x: 500, y: 500 },
];

// Smooth curve from a tool to the hub edge.
function curve(p: { x: number; y: number }) {
  const ex = HUB.x + Math.sign(p.x - HUB.x) * 60;
  const ey = HUB.y + (p.y < HUB.y ? -40 : 40) * (Math.abs(p.x - HUB.x) < 10 ? 1.5 : 0.3);
  const mx = (p.x + ex) / 2;
  return `M ${p.x} ${p.y} C ${mx} ${p.y}, ${mx} ${ey}, ${ex} ${ey}`;
}

export function IntegrationsHub() {
  const items = integrations.slice(0, SPOTS.length);
  return (
    <div className="relative mx-auto aspect-[1000/560] w-full max-w-5xl">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
      <svg
        viewBox="0 0 1000 560"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden
      >
        {items.map((it, i) => {
          const d = curve(SPOTS[i]);
          return (
            <g key={it.name}>
              <path d={d} stroke="var(--line)" strokeWidth="1.5" />
              <path
                d={d}
                pathLength={1000}
                stroke="var(--signal)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="beam"
                style={{ animationDelay: `${i * 0.45}s` }}
              />
            </g>
          );
        })}
      </svg>

      {/* Hub */}
      <div
        className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{ left: "50%", top: `${(HUB.y / 560) * 100}%` }}
      >
        <span aria-hidden className="hub-ring absolute inset-0 rounded-[1.6rem] border border-signal" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-[1.2rem] bg-ink text-ink shadow-[0_20px_60px_-20px_rgba(255,79,26,0.6)] sm:h-28 sm:w-28 sm:rounded-[1.6rem]">
          <PlaneMark size={64} />
        </div>
      </div>

      {/* Tools */}
      {items.map((it, i) => (
        <div
          key={it.name}
          className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
          style={{ left: `${SPOTS[i].x / 10}%`, top: `${(SPOTS[i].y / 560) * 100}%` }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper shadow-[0_10px_30px_-16px_rgba(14,14,12,0.35)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-ink sm:h-[4.5rem] sm:w-[4.5rem] sm:rounded-2xl">
            {it.logo ? (
              <img
                src={it.logo}
                alt={it.name}
                width={32}
                height={32}
                className="h-5 w-5 opacity-80 transition-opacity group-hover:opacity-100 sm:h-8 sm:w-8"
              />
            ) : (
              <span className="text-sm font-bold tracking-tight sm:text-xl">H</span>
            )}
          </div>
          <span className="label hidden text-[0.7rem] text-muted sm:block">{it.name}</span>
        </div>
      ))}
    </div>
  );
}
