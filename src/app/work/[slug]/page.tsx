import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { TextReveal } from "@/components/ui/TextReveal";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Live Project`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <article className="pt-24 sm:pt-32">
      {/* Top Breadcrumb & Status */}
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pb-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All projects</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="inline-flex items-center gap-1.5 border border-rule-strong px-2.5 py-1 text-[10px] text-ink">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-600"
              aria-hidden="true"
            />
            Live Deployment
          </span>
          <span className="text-ink-tertiary">{project.index}</span>
        </div>
      </div>

      {/* Header */}
      <header className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {project.category}
            </p>
            <h1 className="font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-ink">
              <TextReveal immediate>{project.title}</TextReveal>
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-ink-secondary">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-5 lg:border-l border-rule lg:pl-8">
            <p className="text-[15px] text-ink-secondary leading-relaxed">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={project.liveUrl} external variant="accent" withArrow>
                Open Live Demo
              </Button>
              <Button
                href={`/contact?service=${encodeURIComponent(project.serviceMatch)}`}
                variant="outline"
              >
                Build something similar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Real Browser-Framed Live Screenshot */}
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="border border-rule-strong bg-paper-elevated overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-rule bg-paper font-mono text-[11px] text-ink-tertiary">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent truncate transition-colors"
            >
              https://{project.displayUrl}
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink hover:text-accent shrink-0 uppercase tracking-[0.1em] text-[10px]"
            >
              <span>Launch</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              preload
              sizes="(max-width: 1600px) 95vw, 1500px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Verified Metadata Ledger */}
      <section className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-rule">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
              Live URL
            </p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors break-all"
            >
              <span>{project.displayUrl}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
              Category
            </p>
            <p className="text-sm font-medium text-ink">{project.category}</p>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
              Observable Stack / Source
            </p>
            <p className="font-mono text-xs text-ink-secondary leading-relaxed">
              {project.verifiedTech.join(" · ")}
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
              Palette Swatches
            </p>
            <div className="flex items-center gap-2.5 pt-0.5">
              {[
                { label: "Surface", hex: project.palette.surface },
                { label: "Ink", hex: project.palette.ink },
                { label: "Accent", hex: project.palette.accent },
              ].map((sw) => (
                <span
                  key={sw.label}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-secondary"
                >
                  <span
                    className="h-3.5 w-3.5 border border-rule-strong inline-block"
                    style={{ backgroundColor: sw.hex }}
                    aria-hidden="true"
                  />
                  {sw.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Overview, Features & Routes */}
      <section className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-rule pb-16">
          <MotionWrapper className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              01 / Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">
              What the live app does
            </h2>
            <p className="text-base text-ink-secondary leading-[1.72]">
              {project.overview}
            </p>
            {project.dataNote ? (
              <p className="text-xs font-mono text-ink-tertiary border-l-2 border-accent pl-3 leading-relaxed">
                Note: {project.dataNote}
              </p>
            ) : null}
          </MotionWrapper>

          <MotionWrapper delay={0.08} className="lg:col-span-7 lg:pl-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              02 / Verified Features Observed Live
            </p>
            <ul className="space-y-3 pt-1">
              {project.keyFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] text-ink leading-relaxed border-b border-rule pb-3"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </MotionWrapper>
        </div>

        {/* Visual Identity & Routes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-rule pb-16">
          <MotionWrapper className="lg:col-span-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              03 / Visual Identity
            </p>
            <p className="text-[15px] text-ink-secondary leading-[1.72] max-w-xl">
              {project.visualIdentity}
            </p>
          </MotionWrapper>

          <MotionWrapper delay={0.08} className="lg:col-span-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              04 / App Routes &amp; Views
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.routesExplored.map((route) => (
                <span
                  key={route}
                  className="border border-rule-strong bg-paper-elevated px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {route}
                </span>
              ))}
            </div>
          </MotionWrapper>
        </div>

        {/* Highlights */}
        <div className="space-y-8 border-b border-rule pb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            05 / Design &amp; UX Highlights
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-rule">
            {project.highlights.map((note, idx) => (
              <MotionWrapper
                key={note.label}
                delay={idx * 0.06}
                className={`py-7 border-b border-rule space-y-2.5 ${
                  idx < 2 ? "md:border-r md:pr-8" : ""
                } ${idx > 0 ? "md:pl-8" : ""}`}
              >
                <h3 className="font-serif text-2xl text-ink">{note.label}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {note.detail}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-paper-elevated border border-rule p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Try It Live
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
              Explore {project.title} directly in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href={project.liveUrl} external variant="accent" size="lg" withArrow>
              Open Live Demo
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Start a Project
            </Button>
          </div>
        </div>
      </section>

      {/* Next Project Transition */}
      <Link
        href={`/work/${nextProject.slug}`}
        data-cursor="Next Project"
        className="group block bg-obsidian text-obsidian-ink border-t border-obsidian-rule drafting-grid-dark"
      >
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Next Project / {nextProject.index}
            </p>
            <h2 className="font-serif text-5xl sm:text-7xl leading-none tracking-[-0.025em] group-hover:italic transition-all">
              {nextProject.title}
            </h2>
            <p className="text-sm text-obsidian-muted">{nextProject.subtitle}</p>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-obsidian-ink group-hover:text-accent transition-colors shrink-0">
            <span>Inspect project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
