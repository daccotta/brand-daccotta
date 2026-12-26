import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { principles, roles, site } from "@/lib/content";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <>
      <PageHero
        label="Careers"
        title={
          <>
            Build the systems
            <br />
            <span className="text-muted">companies will run on.</span>
          </>
        }
        intro="Small team, real ownership, production work from week one. Remote-first."
      />
      <section className="py-24">
        <Container>
          <div className="label text-muted">
            <span className="text-signal">01</span> / Open roles
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {roles.map((r) => (
              <li key={r.title}>
                <Link
                  href={`mailto:${site.email}?subject=${encodeURIComponent(r.title)}`}
                  className="group grid items-center gap-2 py-8 md:grid-cols-12"
                >
                  <h2 className="text-2xl font-medium tracking-tight transition-transform group-hover:translate-x-2 md:col-span-6 md:text-3xl">
                    {r.title}
                  </h2>
                  <span className="label text-muted md:col-span-3">{r.team}</span>
                  <span className="label text-muted md:col-span-2">{r.location}</span>
                  <span className="text-right text-xl text-signal md:col-span-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="grid-lines-dark bg-ink py-24 text-paper">
        <Container>
          <div className="label text-paper/50">
            <span className="text-signal">02</span> / How we work
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {principles.map((p) => (
              <div key={p.name} className="border-t border-line-dark pt-6">
                <h3 className="text-xl font-medium">{p.name}</h3>
                <p className="mt-2 text-paper/60">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
