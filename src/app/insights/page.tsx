import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { posts } from "@/lib/content";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
        title={
          <>
            Field notes
            <br />
            <span className="text-muted">from production.</span>
          </>
        }
        intro="What we learn shipping and running agents — written for operators and builders."
      />
      <section className="py-24">
        <Container>
          <ul className="divide-y divide-line border-y border-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/insights/${p.slug}`} className="group grid gap-4 py-10 md:grid-cols-12">
                  <span className="label text-muted md:col-span-2">{p.date}</span>
                  <span className="label text-signal md:col-span-2">{p.tag}</span>
                  <div className="md:col-span-7">
                    <h2 className="text-3xl font-medium tracking-tight transition-transform group-hover:translate-x-2 md:text-4xl">
                      {p.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-muted">{p.excerpt}</p>
                  </div>
                  <span className="text-right text-xl md:col-span-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
