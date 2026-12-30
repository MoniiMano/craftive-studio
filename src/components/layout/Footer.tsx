import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { PRIMARY_NAV_LINKS } from "@/data/navigation";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-obsidian text-obsidian-ink border-t border-obsidian-rule drafting-grid-dark">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        {/* Top Monumental Sign-off Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-obsidian-rule">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 bg-accent inline-block" aria-hidden="true" />
              <span className="font-sans text-sm font-semibold uppercase tracking-[0.06em]">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-tight max-w-xl text-obsidian-ink">
              Custom websites &amp; web applications engineered for{" "}
              <em className="italic text-obsidian-muted">clarity, speed, and trust.</em>
            </p>
            <p className="text-sm text-obsidian-muted max-w-md leading-relaxed">
              {SITE_CONFIG.demoDisclaimer}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Navigate
            </p>
            <ul className="space-y-2.5">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2.5 text-sm text-obsidian-ink/85 hover:text-accent transition-colors"
                  >
                    <span className="font-mono text-[10px] text-obsidian-muted tabular-nums">
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Direct Contact
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="block editorial-link text-obsidian-ink hover:text-accent transition-colors w-fit"
              >
                {SITE_CONFIG.email}
              </a>
              <p className="text-obsidian-muted">{SITE_CONFIG.location}</p>
              <p className="flex items-center gap-2 text-obsidian-ink/90">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {SITE_CONFIG.availability.status}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-3">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-obsidian-muted hover:text-obsidian-ink transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top Rail */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 text-xs text-obsidian-muted font-mono">
          <p>
            © {year} {SITE_CONFIG.founderName} · Independent Software Developer
          </p>
          <div className="flex items-center gap-6">
            <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
            <a
              href="#home"
              className="hover:text-obsidian-ink transition-colors uppercase tracking-[0.08em] whitespace-nowrap shrink-0"
            >
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
