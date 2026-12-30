/**
 * Central Brand & Contact Configuration
 * -------------------------------------------------------------------------
 * All verified identity, contact, and social details are maintained here
 * so every page, metadata tag, CTA, and structured data block stays in sync.
 */

export const SITE_CONFIG = {
  brandName: "Monisha V",
  legalName: "Monisha V — Independent Software Developer",
  founderName: "Monisha V",
  roleTitle: "Independent Full-Stack Developer & UI Designer",
  tagline:
    "Custom business websites, SaaS dashboards, full-stack web applications, and AI-integrated products — designed and built directly with Monisha V.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "vmoniimano@gmail.com",
  location: "Remote Worldwide · India (IST / UTC+5:30)",
  responseCommitment: "Direct reply within 1–2 business days",
  availability: {
    status: "Available for freelance projects",
    slotsLabel: "Websites, web apps & redesigns",
    isOpen: true,
  },
  social: [
    {
      label: "GitHub",
      href: "https://github.com/MoniiMano",
      handle: "@MoniiMano",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/monisha-v-267980256/",
      handle: "monisha-v-267980256",
    },
  ],
  demoDisclaimer:
    "All four showcased projects are live web applications deployed on Vercel. Notes on simulated feeds or sample guides reflect each app's own labeling.",
} as const;

export const BUDGET_RANGES = [
  "Not sure yet",
  "Under $3k",
  "$3k – $7.5k",
  "$7.5k – $15k",
  "$15k+",
] as const;

export const TIMELINE_OPTIONS = [
  "Flexible / Exploring",
  "As soon as possible",
  "Within 4–6 weeks",
  "Within 2–3 months",
] as const;
