import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Frame } from "@/components/sections";
import { Container } from "@/components/ui";
import { site, socials } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

const channels = [
  { k: "// primary channel", v: site.email, href: `mailto:${site.email}` },
  { k: "// prefer a call", v: "Book a $0 consultation", href: site.bookingUrl },
];

const elsewhere = [
  { v: "linkedin.com/in/siddharthgupta007", href: socials.linkedin },
  { v: "x.com/siddgupta007", href: socials.x },
];

export default function ContactPage() {
  return (
    <>
      <section className="grid-lines">
        <Container className="pb-16 pt-32 md:pt-40">
          <Frame left="// CAM_06 / INBOUND_CHANNEL" right="// STATUS: LIVE">
            <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="font-mono text-[3.4rem] uppercase leading-[0.95] tracking-[0.02em] sm:text-7xl md:text-[7.5rem]">
                  Contact
                </h1>
                <p className="mt-8 max-w-md text-lg text-muted md:text-xl">
                  Tell us the work you want gone. We reply within one business day.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_80px_-40px_rgba(14,14,12,0.3)]">
                  <div className="label flex items-center justify-between border-b border-line bg-paper-2 px-5 py-3 text-muted">
                    <span className="flex items-center gap-2 text-ink">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> contact.live
                    </span>
                    <span>DE · US · CA · IN</span>
                  </div>
                  <div className="divide-y divide-line">
                    {channels.map((c) => (
                      <a key={c.k} href={c.href} className="group block px-5 py-5">
                        <div className="label text-muted">{c.k}</div>
                        <div className="mt-1 flex items-center justify-between gap-4 text-lg font-semibold tracking-tight md:text-xl">
                          <span className="break-all group-hover:text-signal">{c.v}</span>
                          <span className="text-signal transition-transform group-hover:translate-x-1">→</span>
                        </div>
                      </a>
                    ))}
                    <div className="px-5 py-5">
                      <div className="label text-muted">{"// also on"}</div>
                      <ul className="mt-1 space-y-1">
                        {elsewhere.map((e) => (
                          <li key={e.href}>
                            <a href={e.href} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                              {e.v}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Frame>
        </Container>
      </section>

      <section className="border-t border-line py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="label text-muted">{"// OR_SEND_A_BRIEF"}</div>
              <h2 className="display mt-6 text-5xl md:text-6xl">Brief us in two minutes.</h2>
              <p className="mt-6 max-w-sm text-muted">Starts with a $0 consultation. No pitch decks.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="rounded-[2rem] border border-line bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(14,14,12,0.3)] md:p-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
