import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[78vh] flex items-center pt-24 pb-20 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-y border-rule py-16 sm:py-24">
        <div className="lg:col-span-8 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Error 404 — Route Missing
          </p>
          <h1 className="font-serif text-[clamp(3.2rem,8vw,7rem)] leading-[0.9] tracking-[-0.03em] text-ink">
            This sheet is <em className="italic">not</em> in the archive.
          </h1>
          <p className="text-base text-ink-secondary max-w-lg leading-relaxed">
            The page you requested may have moved or does not exist. Return to
            the main overview or inspect the project archive directly.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
          <Button href="/" variant="primary" size="lg" withArrow>
            Back home
          </Button>
          <Button href="/work" variant="outline" size="lg">
            View work
          </Button>
        </div>
      </div>
    </section>
  );
}
