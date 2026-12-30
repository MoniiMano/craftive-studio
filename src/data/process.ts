import type { ProcessStage } from "@/types/service";

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: "01",
    id: "discovery",
    title: "Discovery",
    shortLabel: "Discovery",
    summary:
      "We clarify the actual business goal, audience, constraints, and what success looks like — before opening a design canvas or writing a single line of code.",
    deliverables: [
      "Stakeholder alignment brief",
      "Audience & conversion priority map",
      "Technical constraints & integrations inventory",
    ],
    clientTouchpoint: "One focused 45-minute working session + async follow-up notes.",
    riskReduced: "Prevents building impressive features that fail to solve the real problem.",
  },
  {
    index: "02",
    id: "planning",
    title: "Planning",
    shortLabel: "Planning",
    summary:
      "Scope is broken into clear milestones, information architecture, technical architecture, and realistic timelines with zero vague retainer padding.",
    deliverables: [
      "Site map & user journey outline",
      "Architecture & stack decision record",
      "Milestone schedule & fixed deliverable checklist",
    ],
    clientTouchpoint: "Written scope document approved before production begins.",
    riskReduced: "Eliminates scope drift, hidden costs, and surprise technical debt.",
  },
  {
    index: "03",
    id: "ux-design",
    title: "UX & Design",
    shortLabel: "Design",
    summary:
      "Visual direction, typographic system, layout composition, and interaction intent are crafted together so the site looks distinct and reads effortlessly on every device.",
    deliverables: [
      "Design tokens, typography & color hierarchy",
      "Responsive layout compositions (mobile through desktop)",
      "Interactive state & motion direction",
    ],
    clientTouchpoint: "Live review checkpoints with direct, concrete feedback cycles.",
    riskReduced: "Catches usability gaps while changes are fast and inexpensive.",
  },
  {
    index: "04",
    id: "development",
    title: "Development",
    shortLabel: "Build",
    summary:
      "Built in clean, strict TypeScript and Next.js App Router with Server Components by default, purposeful motion, and real validation — never bloated template code.",
    deliverables: [
      "Modular, maintainable codebase",
      "Responsive frontend & backend integrations",
      "Preview deployments after every milestone",
    ],
    clientTouchpoint: "Private live preview links so you inspect real software in the browser.",
    riskReduced: "No black-box waiting until launch week to see how it actually works.",
  },
  {
    index: "05",
    id: "testing",
    title: "Testing",
    shortLabel: "Testing",
    summary:
      "Every route, form, animation, and viewport is tested for performance, accessibility, keyboard navigation, hydration integrity, and edge-case failure handling.",
    deliverables: [
      "Cross-viewport responsive verification",
      "Keyboard, contrast & reduced-motion audit",
      "Production build, SEO & Core Web Vitals checks",
    ],
    clientTouchpoint: "Shared QA sign-off walkthrough across mobile and desktop.",
    riskReduced: "Stops broken forms, layout shifts, and mobile overflow before customers see them.",
  },
  {
    index: "06",
    id: "deployment",
    title: "Deployment",
    shortLabel: "Launch",
    summary:
      "Clean production rollout with environment-isolated secrets, domain/DNS verification, sitemap submission readiness, and rollback confidence.",
    deliverables: [
      "Production build & hosting configuration",
      "Environment variable & integration handoff",
      "Robots, sitemap, metadata & canonical verification",
    ],
    clientTouchpoint: "Coordinated launch window with live verification checks.",
    riskReduced: "Turns launch day into a calm, predictable release instead of a scramble.",
  },
  {
    index: "07",
    id: "support",
    title: "Support",
    shortLabel: "Support",
    summary:
      "Full repository ownership transfers to you alongside clear editing guides — with optional ongoing iterations as your business grows.",
    deliverables: [
      "Complete source code & documentation",
      "Post-launch check-in & minor refinements window",
      "Optional sprint retainer for future features",
    ],
    clientTouchpoint: "Direct email access for questions or next-phase roadmap planning.",
    riskReduced: "Ensures you never feel locked in or stranded after day one.",
  },
];

export const TRUST_COMMITMENTS = [
  {
    index: "01",
    title: "Direct accountability",
    detail: "You talk to the exact person designing the interface and shipping the code. Zero account-manager telephone game.",
  },
  {
    index: "02",
    title: "Performance as architecture",
    detail: "Server Components, strict image sizing, lean bundles, and compositor-only motion are built in from line one — not patched later.",
  },
  {
    index: "03",
    title: "Accessible by default",
    detail: "Semantic markup, high-contrast palettes, visible focus states, and full reduced-motion support make your product usable by everyone.",
  },
  {
    index: "04",
    title: "100% ownership & clarity",
    detail: "Clean TypeScript repository, zero proprietary lock-in, environment-safe integrations, and straightforward handover docs.",
  },
];
