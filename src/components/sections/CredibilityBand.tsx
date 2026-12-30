import { TRUST_COMMITMENTS } from "@/data/process";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function CredibilityBand() {
  return (
    <section
      aria-label="Working standards and commitments"
      className="w-full bg-paper-elevated border-b border-rule py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">
              How I Protect Your Project
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.05] tracking-[-0.02em] text-ink">
              Four commitments you can hold me <em className="italic">to.</em>
            </h2>
          </div>
          <p className="lg:col-span-7 text-[15px] text-ink-secondary leading-relaxed max-w-2xl lg:mt-7">
            Hiring an independent developer should feel clear and low-risk. These
            four standards shape every website and web application I deliver —
            from our first call through handover.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-rule">
          {TRUST_COMMITMENTS.map((item, idx) => (
            <MotionWrapper
              key={item.index}
              delay={idx * 0.06}
              className={`py-8 border-b border-rule flex flex-col gap-4 ${
                idx < 3 ? "lg:border-r lg:pr-8" : ""
              } ${idx > 0 ? "lg:pl-8" : ""} ${
                idx % 2 === 0 ? "sm:pr-6 lg:pr-8" : "sm:pl-6 lg:pl-8"
              }`}
            >
              <span className="font-mono text-[11px] text-accent tabular-nums">
                {item.index}
              </span>
              <h3 className="font-serif text-2xl text-ink leading-tight">
                {item.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.detail}
              </p>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
