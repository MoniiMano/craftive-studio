import type { Service } from "@/types/service";

export const SERVICES: Service[] = [
  {
    id: "brand-websites",
    index: "01",
    slug: "flagship-websites",
    title: "Business & Brand Websites",
    shortTitle: "Business Website",
    tagline:
      "Clear, memorable websites that explain your value fast and turn visitors into genuine enquiries.",
    businessProblem:
      "Your current site looks generic, feels outdated, or fails to clearly explain why someone should choose your business over a competitor.",
    whatIDeliver: [
      "Original visual direction tailored to your brand — never a recycled template",
      "Fast, mobile-first Next.js build structured cleanly for search engines",
      "Clear messaging hierarchy and low-friction enquiry paths that convert",
      "Easy-to-update content files, full code ownership, and handover notes",
    ],
    whoBenefits:
      "Small businesses, founders, consultants, studios, and local services ready to make a confident first impression online.",
    engagementShape: "Fixed-scope project · Design + Build",
    typicalTimeline: "3 – 5 weeks",
    stackHighlights: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO Schema"],
  },
  {
    id: "web-apps-saas",
    index: "02",
    slug: "web-apps-and-saas",
    title: "Custom Web Apps & SaaS Dashboards",
    shortTitle: "Web App / SaaS",
    tagline:
      "Reliable client portals, dashboards, and full-stack software built to streamline real operations.",
    businessProblem:
      "Spreadsheets, email threads, or patched-together plugins are slowing your team down — or you need a dependable MVP built properly from day one.",
    whatIDeliver: [
      "End-to-end architecture across user interface, backend APIs, and database",
      "Clean, readable dashboards built for everyday speed on desktop and mobile",
      "Form validation, secure data boundaries, and clear error handling",
      "Staged preview links throughout development plus launch documentation",
    ],
    whoBenefits:
      "Startups launching a first product, operations teams replacing manual work, and businesses needing custom client-facing tools.",
    engagementShape: "Milestone-based build",
    typicalTimeline: "5 – 10 weeks",
    stackHighlights: ["Next.js App Router", "React", "TypeScript", "PostgreSQL", "Zod"],
  },
  {
    id: "frontend-redesigns",
    index: "03",
    slug: "frontend-and-redesigns",
    title: "Website Redesigns & Speed Upgrades",
    shortTitle: "Redesign / Speed",
    tagline:
      "Fix slow loading, confusing navigation, and dated layouts without starting over blindly.",
    businessProblem:
      "Visitors bounce on mobile, struggle to find your services or contact button, or wait too long for heavy pages to load.",
    whatIDeliver: [
      "Practical UX, mobile usability, speed, and accessibility audit",
      "Clean visual refresh preserving what already works for your customers",
      "Image optimization, layout-shift fixes, and leaner frontend code",
      "Smooth interactions that respect reduced-motion accessibility settings",
    ],
    whoBenefits:
      "Established businesses with an existing website that needs sharper presentation, faster performance, and better enquiry flow.",
    engagementShape: "Focused redesign sprint",
    typicalTimeline: "2 – 4 weeks",
    stackHighlights: ["Core Web Vitals", "WCAG AA", "Server Components", "Next Image", "Tailwind"],
  },
  {
    id: "ai-products",
    index: "04",
    slug: "ai-integrated-products",
    title: "AI-Integrated Web Products",
    shortTitle: "AI Product",
    tagline:
      "Practical AI workflows that save your team real hours — designed to stay accurate and easy to review.",
    businessProblem:
      "You want to automate repetitive intake, drafting, or summarizing, but a generic chatbot bolted onto your site frustrates users instead of helping.",
    whatIDeliver: [
      "Focused workflow UX where humans stay in control of every output",
      "Server-side API integration with strict output validation and fallbacks",
      "Structured intake, search, document, or assistant interfaces",
      "Safe environment-isolated API keys and basic abuse/rate-limit protection",
    ],
    whoBenefits:
      "Teams and founders automating manual note-taking, customer qualification, research, or internal drafting workflows.",
    engagementShape: "Scoped prototype-to-production build",
    typicalTimeline: "3 – 6 weeks",
    stackHighlights: ["Streaming APIs", "Structured Outputs", "TypeScript", "Zod", "Node"],
  },
  {
    id: "advisory-architecture",
    index: "05",
    slug: "technical-advisory",
    title: "Technical Direction & Launch Checks",
    shortTitle: "Advisory / Audit",
    tagline:
      "Clear second-opinion guidance before you commit a larger budget or push an important launch live.",
    businessProblem:
      "Choosing the wrong tools, scope, or architecture early can lead to expensive rewrites and missed launch dates.",
    whatIDeliver: [
      "Plain-English review of your current site, codebase, or product plan",
      "Prioritized checklist of quick wins vs. larger structural fixes",
      "Pre-launch checks covering SEO, accessibility, forms, and responsiveness",
      "Direct async answers tailored for non-technical founders",
    ],
    whoBenefits:
      "Founders planning a new build, or teams wanting an independent engineering review before launch.",
    engagementShape: "Short diagnostic block",
    typicalTimeline: "1 – 2 weeks",
    stackHighlights: ["Architecture", "Performance", "Accessibility", "SEO", "QA"],
  },
];

export const SERVICE_FAQS = [
  {
    question: "What happens after I send a message?",
    answer:
      "I read every enquiry personally and reply within 1–2 business days with honest thoughts on scope, approximate timing, and any quick clarifying questions. If it looks like a strong match, we can schedule a short intro call — no pressure or pushy sales pitch.",
  },
  {
    question: "Do I need a finished spec or budget before reaching out?",
    answer:
      "Not at all. A couple of sentences about what you are trying to build or fix is plenty to start. I will help you narrow the scope to the simplest version that delivers real value.",
  },
  {
    question: "Do I work directly with you throughout the project?",
    answer:
      "Yes. You work directly with me (Monisha V) from our first conversation through design, development, testing, and launch — so decisions stay fast and nothing gets lost in handoffs.",
  },
  {
    question: "Are the showcased projects live applications?",
    answer:
      "Yes — all four projects in the Work section (Unplanned, Crypto Coinly, CineSearch, and RenderScope) are live deployed web apps you can click and explore directly. Where an app uses sample listings or simulated quotes, that is clearly noted.",
  },
  {
    question: "Will I own my website and code when it launches?",
    answer:
      "Yes. You receive full ownership of the clean source code, deployment setup, and straightforward instructions for making updates — with optional ongoing support whenever you need new features.",
  },
];
