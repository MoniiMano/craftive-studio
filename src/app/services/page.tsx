import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";
import { TextReveal } from "@/components/ui/TextReveal";
import { ServicesFaq } from "@/components/sections/ServicesFaq";
import { CredibilityBand } from "@/components/sections/CredibilityBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Capabilities & Services",
  description: `Web design, Next.js frontend engineering, custom SaaS applications, AI-integrated products, and responsive redesigns by ${SITE_CONFIG.brandName}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 border-b border-rule">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-4">
          03 / Capabilities &amp; Solutions
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <h1 className="lg:col-span-8 font-serif text-[clamp(3rem,7vw,6.8rem)] leading-[0.9] tracking-[-0.03em] text-ink">
            <TextReveal immediate>Engineering clarity</TextReveal>
            <TextReveal immediate delay={0.09}>
              for <em className="italic text-accent">every</em> stage of growth.
            </TextReveal>
          </h1>
          <p className="lg:col-span-4 text-base text-ink-secondary leading-relaxed">
            Every scope is structured around the outcome your business actually
            needs — transparent deliverables, honest timelines, and direct
            execution from design through launch.
          </p>
        </div>
      </section>

      {/* Detailed Service Breakdowns */}
      <section className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 divide-y divide-rule">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.slug}
            className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start scroll-mt-24"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs text-accent">
                <span className="tabular-nums">{service.index}</span>
                <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
                <span className="uppercase tracking-[0.12em] text-ink-tertiary">
                  {service.typicalTimeline}
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-ink">
                {service.title}
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed max-w-md">
                {service.tagline}
              </p>
              <div className="pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                  className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-accent transition-colors"
                >
                  <span>Enquire about this scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent mb-2">
                    Business Problem
                  </h3>
                  <p className="text-[15px] text-ink leading-relaxed">
                    {service.businessProblem}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-2">
                    Who Benefits
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {service.whoBenefits}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-2">
                    Engagement Format
                  </h3>
                  <p className="text-sm font-medium text-ink">
                    {service.engagementShape}
                  </p>
                </div>
              </div>

              <div className="space-y-6 sm:border-l border-rule sm:pl-8">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-3">
                    Deliverables
                  </h3>
                  <ul className="space-y-3">
                    {service.whatIDeliver.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 bg-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-rule">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-2">
                    Core Stack
                  </h3>
                  <p className="font-mono text-xs text-ink-secondary leading-relaxed">
                    {service.stackHighlights.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <CredibilityBand />

      {/* FAQ Section */}
      <section className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Common Questions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.02] text-ink">
              Straight answers before we start.
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Have something more specific in mind? Share a short brief and I
              will reply directly.
            </p>
            <div className="pt-2">
              <Button href="/contact" variant="outline" withArrow>
                Start a conversation
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ServicesFaq />
          </div>
        </div>
      </section>
    </div>
  );
}
