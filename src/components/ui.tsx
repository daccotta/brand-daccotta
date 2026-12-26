import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-5 md:px-10 ${className}`}>{children}</div>;
}

// Daccotta mark: a top-down Douglas C-47 Skytrain silhouette, banked 45° for motion.
export function PlaneMark({ size = 24, tile = true }: { size?: number; tile?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {tile && <rect width="24" height="24" rx="6" fill="currentColor" />}
      <g transform="rotate(40 12 12) translate(12 12) scale(0.86) translate(-12 -12)" fill="var(--signal)">
        <path d="M12 1.6C13.3 1.6 13.6 3.2 13.6 4.8L13.5 12.8L12.7 20.6H11.3L10.5 12.8L10.4 4.8C10.4 3.2 10.7 1.6 12 1.6Z"/>
        <path d="M10.7 8.9L1 10.5L1.2 11.9L10.7 12.7Z"/>
        <path d="M13.3 8.9L23 10.5L22.8 11.9L13.3 12.7Z"/>
        <rect x="6.3" y="6.8" width="2" height="5.6" rx="1"/>
        <rect x="15.7" y="6.8" width="2" height="5.6" rx="1"/>
        <path d="M11.2 17.9L7.2 18.9L7.4 20.1L11.3 19.9Z"/>
        <path d="M12.8 17.9L16.8 18.9L16.6 20.1L12.7 19.9Z"/>
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <PlaneMark size={26} />
      <span className="text-[1.15rem]">daccotta</span>
    </span>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: BtnProps) {
  const styles = {
    primary: "bg-ink text-paper hover:bg-signal",
    ghost: "border border-line text-ink hover:border-ink",
    light: "bg-paper text-ink hover:bg-signal hover:text-paper",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition-colors ${styles} ${className}`}
    >
      {children}
      <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-signal transition-colors group-hover:bg-current" />
    </Link>
  );
}

export function SectionHead({
  index,
  label,
  title,
  intro,
  dark = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div data-reveal className="grid gap-6 md:grid-cols-12">
      <div className={`label md:col-span-3 ${dark ? "text-paper/50" : "text-muted"}`}>
        <span className="text-signal">{index}</span> / {label}
      </div>
      <div className="md:col-span-9">
        <h2 className="display text-4xl md:text-6xl">{title}</h2>
        {intro && <p className={`mt-6 max-w-2xl text-lg ${dark ? "text-paper/70" : "text-muted"}`}>{intro}</p>}
      </div>
    </div>
  );
}

export function PageHero({ label, title, intro }: { label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="grid-lines border-b border-line">
      <Container className="pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="label text-muted">
          <span className="text-signal">●</span> {label}
        </div>
        <h1 className="display mt-6 max-w-5xl text-5xl md:text-8xl">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
      </Container>
    </section>
  );
}

export function SampleTag() {
  return (
    <span className="label rounded-full border border-dashed border-signal px-2 py-0.5 text-[0.62rem] text-signal">
      Sample
    </span>
  );
}
