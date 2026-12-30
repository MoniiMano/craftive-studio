import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { DraftingRule } from "@/components/ui/DraftingRule";
import { TextReveal } from "@/components/ui/TextReveal";

const CONTRAST_ROWS = [
  {
    index: "01",
    dimension: "Communication",
    typical: "Briefs pass from sales to account managers to junior contractors.",
    direct: "You speak directly with the engineer designing the interface and shipping the code.",
  },
  {
    index: "02",
    dimension: "Design × Code",
    typical: "Static mockups break once handed off to a separate build team.",
    direct: "Typography, layout, responsiveness, and motion are engineered inside one tight loop.",
  },
  {
    index: "03",
    dimension: "Performance",
    typical: "Heavy templates, bloated plugins, and layout shifts patched after launch.",
    direct: "Server-first architecture, strict asset budgets, and accessibility built from day one.",
  },
];

const CAPABILITY_DOMAINS = [
  {
    index: "A",
    title: "Digital Presence",
    items: "Flagship Brand Websites · Creative Launches · Editorial Storefronts · Local Business Upgrades",
  },
  {
    index: "B",
    title: "Product Engineering",
    items: "Custom Web Apps · SaaS Platforms · Internal Cockpits · Multi-Step Client Portals",
  },
  {
    index: "C",
    title: "Modern Architecture",
    items: "Next.js App Router · TypeScript · React Server Components · API & Schema Validation",
  },
  {
    index: "D",
    title: "Intelligent Workflows",
    items: "AI-Integrated Interfaces · Structured Extraction · Streaming Assistants · Review UX",
  },
];

export function IdentitySection() {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-b border-rule"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Headline */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              02 / About &amp; Working Directly
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.35rem)] leading-[0.98] tracking-[-0.025em] text-ink">
              <TextReveal>Hi, I&apos;m {SITE_CONFIG.founderName}.</TextReveal>
              <TextReveal delay={0.08}>
                One partner from <em className="italic">idea</em>
              </TextReveal>
              <TextReveal delay={0.16}>to live launch.</TextReveal>
            </h2>
            <p className="text-base text-ink-secondary leading-[1.65] max-w-md">
              Good software rarely fails because of missing features. It fails
              in the gap between business goals, clear design, and dependable
              engineering. Working directly removes that gap.
            </p>

            {/* Verified Public Profile Links for Instant Trust */}
            <div className="pt-4 border-t border-rule space-y-3 max-w-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                Verify my profile &amp; code
              </p>
              <div className="flex flex-wrap gap-5">
                {SITE_CONFIG.social.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Manifesto + Contrast Ledger */}
          <div className="lg:col-span-7 space-y-14">
            <MotionWrapper className="space-y-5">
              <p className="font-serif text-2xl sm:text-[32px] leading-[1.25] tracking-[-0.015em] text-ink">
                Most websites force a false choice: look memorable and run
                slowly, or load fast and feel forgettable. I build the quiet
                third option —{" "}
                <em className="italic text-accent">distinctive work</em> that
                reads effortlessly, respects your visitors&apos; time, and gives
                your business a genuine edge.
              </p>
              <p className="text-[15px] sm:text-base text-ink-secondary leading-[1.7] max-w-2xl">
                Whether you are a founder shaping a first product, a growing
                company replacing a tired template, or a local business ready to
                look the part online, every engagement is built on honest scope,
                plain-English updates, and clean code you fully own.
              </p>
            </MotionWrapper>

            {/* Architectural Contrast Ledger */}
            <div className="space-y-2">
              <div className="grid grid-cols-12 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                <span className="col-span-12 sm:col-span-3">Standard</span>
                <span className="hidden sm:block sm:col-span-4">Typical Agency Handoff</span>
                <span className="hidden sm:block sm:col-span-5 text-accent">
                  Working With Me
                </span>
              </div>
              <DraftingRule />

              {CONTRAST_ROWS.map((row, idx) => (
                <MotionWrapper
                  key={row.index}
                  delay={idx * 0.06}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 border-b border-rule items-baseline"
                >
                  <div className="sm:col-span-3 flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                      {row.index}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {row.dimension}
                    </span>
                  </div>
                  <p className="sm:col-span-4 text-sm text-ink-tertiary leading-relaxed">
                    <span className="sm:hidden font-mono text-[10px] uppercase tracking-[0.1em] block mb-1">
                      Conventional:
                    </span>
                    {row.typical}
                  </p>
                  <p className="sm:col-span-5 text-sm font-medium text-ink leading-relaxed">
                    <span className="sm:hidden font-mono text-[10px] uppercase tracking-[0.1em] text-accent block mb-1">
                      Direct:
                    </span>
                    {row.direct}
                  </p>
                </MotionWrapper>
              ))}
            </div>

            {/* Domain Index Strip */}
            <div className="pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-4">
                Technical &amp; Creative Domains
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-rule">
                {CAPABILITY_DOMAINS.map((domain, idx) => (
                  <MotionWrapper
                    key={domain.index}
                    delay={idx * 0.05}
                    className={`py-5 border-b border-rule ${
                      idx % 2 === 0 ? "sm:pr-8 sm:border-r" : "sm:pl-8"
                    }`}
                  >
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-mono text-[11px] text-accent">
                        [{domain.index}]
                      </span>
                      <h3 className="text-sm font-semibold text-ink tracking-tight">
                        {domain.title}
                      </h3>
                    </div>
                    <p className="text-[13px] text-ink-secondary leading-relaxed">
                      {domain.items}
                    </p>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
