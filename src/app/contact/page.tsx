import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Start a project" };

export default function ContactPage() {
  return (
    <section className="grid-lines">
      <Container className="pb-24 pt-36 md:pt-44">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="label text-muted">
              <span className="text-signal">●</span> Start a project
            </div>
            <h1 className="display mt-6 text-6xl md:text-8xl">Tell us the work you want gone.</h1>
            <p className="mt-8 max-w-md text-lg text-muted">
              Every project starts with a free solution consultation. We reply within one business day, map your workflow
              with you and come back with a plan built for your business.
            </p>
            <div className="mt-12 space-y-6 border-t border-line pt-8">
              <div>
                <div className="label text-muted">Email</div>
                <a href={`mailto:${site.email}`} className="mt-1 block text-xl hover:text-signal">
                  {site.email}
                </a>
              </div>
              <div>
                <div className="label text-muted">Prefer a call?</div>
                <a href={site.bookingUrl} className="mt-1 block text-xl hover:text-signal">
                  Book a free consultation →
                </a>
              </div>
              <div>
                <div className="label text-muted">Clients in</div>
                <p className="mt-1 text-xl">Germany · United States · Canada · India</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-line bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(14,14,12,0.3)] md:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
