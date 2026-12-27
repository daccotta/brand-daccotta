import Link from "next/link";
import { services, site, socials } from "@/lib/content";
import { Container, Logo } from "./ui";

const cols = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "Work", href: "/work" },
      { label: "Method", href: "/method" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Careers", href: "/careers" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "Start a project", href: "/contact" },
      { label: "Contact us", href: `mailto:${site.email}` },
      ...(socials.linkedin ? [{ label: "LinkedIn", href: socials.linkedin }] : []),
      { label: "X / Twitter", href: socials.x },
    ],
  },
];

export function Footer() {
  return (
    <footer className="grid-lines border-t border-line bg-paper-2 text-ink">
      <Container className="pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-muted">{site.description}</p>
            <address className="mt-8 not-italic">
              <div className="label text-muted">Office</div>
              <p className="mt-2 text-ink/80">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>
            <div className="label mt-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-muted">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" />
              All agents operational
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title} className="md:col-span-2 md:last:col-span-3">
              <div className="label text-muted">{col.title}</div>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-ink/80 transition-colors hover:text-signal"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="display mt-20 select-none text-[22vw] leading-[0.8] text-ink/[0.06] md:text-[17vw]"
        >
          daccotta
        </div>
        <div className="label mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-muted md:flex-row">
          <span>© 2026 Daccotta. Agentic implementation company.</span>
          <span className="flex gap-6">
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
