import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CredibilityBand } from "@/components/sections/CredibilityBand";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} — Independent Software & Web Engineering`,
  description: SITE_CONFIG.tagline,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IdentitySection />
      <ServicesSection />
      <SelectedWorkSection />
      <ProcessSection />
      <CredibilityBand />
      <ContactSection />
    </>
  );
}
