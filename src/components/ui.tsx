import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="0" y="0" width="22" height="22" rx="5" fill="currentColor" />
        <path d="M6 5h5.2a6 6 0 0 1 0 12H6z" fill="var(--signal)" />
      </svg>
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
    <div className="grid gap-6 md:grid-cols-12">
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
