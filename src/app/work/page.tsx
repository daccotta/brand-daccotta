import type { Metadata } from "next";
import { CTA, WorkList } from "@/components/blocks";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        title={
          <>
            Systems in production.
            <br />
            <span className="text-muted">Measured by what they return.</span>
          </>
        }
        intro="Every engagement starts with a number we agree to move. These are the kinds of results we design for."
      />
      <WorkList index="01" />
      <CTA />
    </>
  );
}
