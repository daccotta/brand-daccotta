import type { Metadata } from "next";
import Link from "next/link";
import { CTA, MethodSection } from "@/components/blocks";
import { Container, PageHero } from "@/components/ui";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={
          <>
            AI automation first.
            <br />
            <span className="text-muted">Everything it needs around it.</span>
          </>
        }
        intro="Agents only pay off when they connect to real systems, real apps and real devices. We build all of it, so nothing falls between vendors."
      />
      <section className="py-10 md:py-16">
        <Container>
          <ul className="divide-y divide-line border-b border-line">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid items-center gap-4 py-10 md:grid-cols-12 md:gap-8"
                >
                  <span className="label text-signal md:col-span-1">{s.index}</span>
                  <h2 className="text-4xl font-medium tracking-tight transition-transform group-hover:translate-x-2 md:col-span-4 md:text-5xl">
                    {s.name}
                  </h2>
                  <p className="text-muted md:col-span-5">{s.summary}</p>
                  <span className="label flex items-center justify-end gap-2 md:col-span-2">
                    {s.lead && <span className="rounded-full bg-signal px-2 py-0.5 text-[0.6rem] text-paper">Lead</span>}
                    <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <MethodSection index="02" />
      <div className="pt-24">
        <CTA />
      </div>
    </>
  );
}
