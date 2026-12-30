import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { TextReveal } from "@/components/ui/TextReveal";
import { ProjectsArchive } from "@/components/sections/ProjectsArchive";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Selected Work & Live Projects",
  description: `Explore live web applications built by ${SITE_CONFIG.brandName}: Unplanned, Crypto Coinly, CineSearch, and RenderScope.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-rule mb-12">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              04 / Live Work Archive
            </p>
            <h1 className="font-serif text-[clamp(3rem,7vw,6.8rem)] leading-[0.9] tracking-[-0.03em] text-ink">
              <TextReveal immediate>Live web apps,</TextReveal>
              <TextReveal immediate delay={0.09}>
                ready to <em className="italic text-accent">click</em> &amp; try.
              </TextReveal>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm text-ink-secondary leading-relaxed">
              {SITE_CONFIG.demoDisclaimer}
            </p>
          </div>
        </header>

        <ProjectsArchive />

        {/* Archive Bottom CTA */}
        <div className="mt-24 pt-14 border-t border-rule flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Start Something New
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ink leading-tight">
              Need a website or custom web app built for your business?
            </h2>
          </div>
          <Button href="/contact" variant="primary" size="lg" withArrow>
            Start a Project
          </Button>
        </div>
      </div>
    </div>
  );
}
