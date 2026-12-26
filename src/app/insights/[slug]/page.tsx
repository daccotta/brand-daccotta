import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/blocks";
import { Container } from "@/components/ui";
import { posts } from "@/lib/content";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function PostPage(props: PageProps<"/insights/[slug]">) {
  const { slug } = await props.params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <article>
        <header className="grid-lines border-b border-line">
          <Container className="pb-16 pt-36 md:pt-44">
            <Link href="/insights" className="label text-muted hover:text-ink">
              ← All insights
            </Link>
            <div className="label mt-10 flex gap-4 text-muted">
              <span className="text-signal">{p.tag}</span>
              <span>{p.date}</span>
            </div>
            <h1 className="display mt-6 max-w-4xl text-5xl md:text-7xl">{p.title}</h1>
            <p className="mt-8 max-w-2xl text-xl text-muted">{p.excerpt}</p>
          </Container>
        </header>
        <Container className="py-20">
          <div className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed">
            <p className="rounded-2xl border border-dashed border-signal p-5 text-base text-signal">
              Article body placeholder. Long-form posts will be authored in MDX.
            </p>
            <p>
              This template sets the reading measure, type scale and rhythm for long-form Daccotta writing: one column of
              roughly 65 characters, generous line height, and mono labels for metadata.
            </p>
            <h2 className="pt-6 text-3xl font-medium tracking-tight">A section heading</h2>
            <p className="text-muted">
              Body copy continues here. Pull quotes, code blocks and figures will follow the same grid and colour rules
              as the rest of the site.
            </p>
            <blockquote className="border-l-2 border-signal pl-6 text-2xl tracking-tight">
              “Agents take the repetition; people keep the judgment.”
            </blockquote>
          </div>
        </Container>
      </article>
      <CTA />
    </>
  );
}
