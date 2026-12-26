import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHero label="Legal" title="Terms" intro="Placeholder. Final copy to be supplied and reviewed before launch." />
      <Container className="py-20">
        <div className="max-w-2xl space-y-4 text-muted">
          <p>This page will hold Daccotta&apos;s terms policy.</p>
        </div>
      </Container>
    </>
  );
}
