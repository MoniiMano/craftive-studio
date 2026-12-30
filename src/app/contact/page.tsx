import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { TextReveal } from "@/components/ui/TextReveal";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Start a Project Brief",
  description: `Tell ${SITE_CONFIG.brandName} about your website, web application, SaaS platform, or redesign project.`,
  alternates: { canonical: "/contact" },
};

async function ContactSectionFromParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <ContactSection defaultProjectType={service} compactTop />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <div className="pt-28 sm:pt-36">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pb-12 border-b border-rule mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">
          Direct Enquiry
        </p>
        <h1 className="font-serif text-[clamp(3rem,6.8vw,6.4rem)] leading-[0.9] tracking-[-0.03em] text-ink">
          <TextReveal immediate>Project Dispatch</TextReveal>
        </h1>
      </div>

      <Suspense fallback={<ContactSection compactTop />}>
        <ContactSectionFromParams searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
