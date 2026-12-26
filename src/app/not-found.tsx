import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid-lines">
      <Container className="pb-32 pt-44">
        <div className="label text-signal">404 · agent not found</div>
        <h1 className="display mt-6 text-6xl md:text-9xl">Nothing runs here.</h1>
        <div className="mt-10">
          <Button href="/">Back home</Button>
        </div>
      </Container>
    </section>
  );
}
