import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { TextReveal } from "@/components/ui/TextReveal";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ContactForm } from "@/features/contact/components/ContactForm";

interface ContactSectionProps {
  defaultProjectType?: string;
  compactTop?: boolean;
}

const NEXT_STEPS = [
  {
    index: "01",
    title: "Personal read",
    detail: "I read your message directly — no automated sales funnel.",
  },
  {
    index: "02",
    title: "Honest reply",
    detail: "Within 1–2 business days with clear thoughts on scope and timing.",
  },
  {
    index: "03",
    title: "Optional quick call",
    detail: "Only if we're a good fit — zero pressure or long pitch decks.",
  },
];

export function ContactSection({
  defaultProjectType,
  compactTop = false,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className={`relative w-full bg-paper ${
        compactTop ? "pt-10 pb-20 sm:pb-28" : "py-20 sm:py-28 lg:py-32"
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Pitch & Reassurance Column */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                06 / Contact {SITE_CONFIG.founderName}
              </p>
              <h2 className="font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] leading-[0.94] tracking-[-0.025em] text-ink">
                <TextReveal>Let&apos;s talk about</TextReveal>
                <TextReveal delay={0.08}>
                  what you&apos;re <em className="italic">building.</em>
                </TextReveal>
              </h2>
              <p className="text-[15px] sm:text-base text-ink-secondary leading-[1.68] max-w-md">
                You don&apos;t need a finished specification or firm budget to
                reach out. Share a short note about your business and what you
                want to launch or improve.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-rule">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                Email directly
              </p>
              <CopyEmailButton email={SITE_CONFIG.email} />
            </div>

            {/* Verified Profiles */}
            <div className="flex flex-wrap items-center gap-6 pt-1">
              {SITE_CONFIG.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.09em] text-ink hover:text-accent transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* What Happens Next Reassurance */}
            <div className="space-y-4 pt-6 border-t border-rule">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                What happens after you write
              </p>
              <ol className="space-y-3">
                {NEXT_STEPS.map((step) => (
                  <li key={step.index} className="flex items-baseline gap-3 text-sm">
                    <span className="font-mono text-[11px] text-accent tabular-nums shrink-0">
                      {step.index}
                    </span>
                    <span className="text-ink-secondary leading-relaxed">
                      <strong className="font-semibold text-ink">
                        {step.title} —
                      </strong>{" "}
                      {step.detail}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Low-Friction Project Brief Form */}
          <div className="lg:col-span-7 lg:border-l border-rule lg:pl-14">
            <ContactForm defaultProjectType={defaultProjectType} />
          </div>
        </div>
      </div>
    </section>
  );
}
