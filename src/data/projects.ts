import type { Project } from "@/types/project";

/**
 * Centralized Portfolio Projects Dataset
 * -------------------------------------------------------------------------
 * Every entry reflects verified live UI, routes, features, and publicly
 * observable details from the deployed application. No fabricated metrics,
 * client claims, or unverified technology stacks are included.
 * Add future projects to this array and they automatically appear across
 * the Homepage Work Theater, Hero Showcase, /work archive, /work/[slug]
 * detail pages, and sitemap.xml.
 */

export const PROJECTS: Project[] = [
  {
    id: "unplanned",
    index: "01",
    slug: "unplanned",
    title: "Unplanned",
    subtitle: "Local experience discovery & loose day-planning web app",
    category: "Discovery & Planning",
    status: "Live",
    liveUrl: "https://unplanned-beta.vercel.app/",
    displayUrl: "unplanned-beta.vercel.app",
    image: "/showcase/unplanned.png",
    imageAlt:
      "Live screenshot of Unplanned showing the warm cream header, hero headline Don't plan everything. Discover something., hillside sunrise photo card, and multi-filter local experience search bar",
    dataNote:
      "Uses a curated Bengaluru, India sample guide with estimated outing budgets and durations.",
    palette: {
      surface: "#F6F3EC",
      ink: "#1E3028",
      accent: "#D36B49",
    },
    summary:
      "A warm editorial travel-guide web app that helps people discover local outings, filter by time and budget, browse by mood, save favorites, and build loose day plans.",
    overview:
      "Built around the prompt \"Find unexpected places, unique experiences and little adventures around you,\" Unplanned replaces rigid itineraries with mood-led discovery and spontaneous suggestions starting from a Bengaluru, India sample guide — no login required.",
    keyFeatures: [
      "Multi-filter experience search by area (Bengaluru, Indiranagar, Koramangala, Jayanagar, Malleshwaram, Whitefield, Yelahanka), duration, budget, and category",
      "Six mood-driven discovery cards (Outdoorsy, Foodie, Curious, Slow & easy, Creative, After dark)",
      "Curated sections for Popular experiences, Hidden gems, Weekend adventures, and Explore nearby",
      "Bookmark/save favorite outings, view trips, explore an interactive map route, and trigger spontaneous ideas with Surprise me",
      "Dedicated step-by-step loose itinerary planner (/plan) with no account wall",
    ],
    verifiedTech: [
      "Deployed on Vercel",
      "Responsive Web App",
      "Multi-filter client search",
    ],
    visualIdentity:
      "Warm cream editorial canvas paired with deep forest-green headings, soft sage containers, terracotta primary actions, crisp white cards, and full-bleed outing photography.",
    routesExplored: ["/discover", "/plan", "/adventure", "/map", "/saved", "/trips"],
    highlights: [
      {
        label: "Zero-Friction Access",
        detail: "Visitors can search, filter, save spots, and plan a day immediately without creating an account.",
      },
      {
        label: "Mood-First Navigation",
        detail: "Balances structured dropdown filters with intuitive feeling-based browsing for spontaneous outings.",
      },
      {
        label: "Honest Sample Data",
        detail: "Explicitly labels listings as sample experiences with approximate cost estimates and photo credits.",
      },
    ],
    serviceMatch: "Business Website",
  },
  {
    id: "crypto-coinly",
    index: "02",
    slug: "crypto-coinly",
    title: "Crypto Coinly",
    subtitle: "Multi-asset crypto & equity portfolio terminal",
    category: "Dashboards & Terminals",
    status: "Live",
    liveUrl: "https://crypto-coinly.vercel.app/",
    displayUrl: "crypto-coinly.vercel.app",
    image: "/showcase/crypto-coinly.png",
    imageAlt:
      "Live screenshot of Crypto Coinly terminal showing live-updating simulated portfolio equity, interactive amber Net Worth curve, Capital Exposure breakdown, Alpha Leaders, and Drawdown Watch",
    dataNote:
      "Powered by a clearly labeled simulated real-time quote feed across 11 equity/ETF and crypto holdings.",
    palette: {
      surface: "#0F1114",
      ink: "#F4F5F7",
      accent: "#E8B44C",
    },
    summary:
      "A dark-themed multi-asset portfolio tracker and market terminal featuring a live-ticking simulated quote feed, equity/P&L curves, capital exposure breakdowns, and an interactive holdings ledger.",
    overview:
      "Coinly brings equities, ETFs, and digital assets into one dense, keyboard-friendly workspace. Visitors can inspect real-time simulated valuations, switch timeframes, filter or edit positions, review automated portfolio health checks, and track recent executions across dedicated terminal views.",
    keyFeatures: [
      "Top scrolling ticker marquee across stocks, ETFs, and crypto (AAPL, NVDA, MSFT, GOOGL, META, TSLA, SPY, BTC, ETH, SOL, LINK, XRP)",
      "Total portfolio equity chart toggling between Net Worth and P/L Curve across 1W, 1M, 3M, 6M, 1Y, and ALL timeframes",
      "Capital Exposure breakdown comparing Equities vs. Crypto allocation, top position weights, Cost Basis, Unrealized ROI, and Diversification score",
      "Interactive Active Positions ledger with search, ALL / STOCKS / CRYPTO filter tabs, and Add, Edit, and Remove position actions",
      "Alpha Leaders, Drawdown Watch, automated Portfolio Intelligence checks, Execution Tape, global ticker search (⌘K), currency switcher, and theme toggle",
    ],
    verifiedTech: [
      "Next.js App Router",
      "AG Grid",
      "Simulated real-time feed",
      "Deployed on Vercel",
    ],
    visualIdentity:
      "Deep charcoal financial terminal surface with 1px hairline panel dividers, tabular monospaced figures, amber/gold crypto accents, cyan equity bars, emerald gains, and coral drawdown cues.",
    routesExplored: ["/portfolio", "/watchlist", "/markets", "/analytics", "/assets/[ticker]"],
    highlights: [
      {
        label: "Real-Time Simulated Updates",
        detail: "Equity totals, 24h deltas, and individual asset quotes tick smoothly client-side with clear SIMULATED status badges.",
      },
      {
        label: "Dense Numeric Legibility",
        detail: "Tabular numeric alignment and clean hairline hierarchy keep KPIs, exposure bars, and tables scannable.",
      },
      {
        label: "Multi-View Workspace",
        detail: "Collapsible sidebar links cleanly across Overview, Holdings, Watchlist, Markets, Analytics, and asset detail routes.",
      },
    ],
    serviceMatch: "Web App / SaaS",
  },
  {
    id: "cinesearch",
    index: "03",
    slug: "cinesearch",
    title: "CineSearch",
    subtitle: "Film & TV discovery app powered by OMDb metadata",
    category: "Discovery & Planning",
    status: "Live",
    liveUrl: "https://cinesearch-azure.vercel.app/",
    displayUrl: "cinesearch-azure.vercel.app",
    image: "/showcase/cinesearch.png",
    imageAlt:
      "Live screenshot of CineSearch showing the dark cinema-gold hero Find Your Next Screen Obsession, search input with keyboard shortcut hint, quick-try chips, and Featured Screening Picks",
    dataNote:
      "Powered by live OMDb API metadata including IMDb, Rotten Tomatoes, and Metascore ratings.",
    palette: {
      surface: "#121215",
      ink: "#FFFFFF",
      accent: "#F5C518",
    },
    summary:
      "A cinema-themed movie and TV discovery web app backed by the OMDb API, combining instant keyboard-shortcut search, curated genre collections, critic ratings, and a personal watchlist.",
    overview:
      "CineSearch helps viewers move past endless scrolling to find movies, series, or episodes quickly — surfacing official posters, IMDb/Rotten Tomatoes/Metascore scores, release years, curated mood collections, and Grid/List filtering in one responsive screening-room interface.",
    keyFeatures: [
      "Search movies, series, and episodes with a / keyboard shortcut and instant quick-try title chips",
      "Featured Screening Picks row displaying live OMDb/IMDb posters, media type badges, star ratings, release years, and detail views",
      "Four curated Explore by Mood & Genre collections (Cosmic & Sci-Fi Epics, Mystery & Neo-Noir, Prestige Television, Animated Masterworks)",
      "Filtering by Movie, Series, or Episode alongside release year filtering, sorting, and Grid/List layout switching",
      "Personal session Watchlist toggle to bookmark films and shows directly from cards or detail views",
    ],
    verifiedTech: [
      "OMDb API",
      "Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono)",
      "Deployed on Vercel",
    ],
    visualIdentity:
      "Dark screening-room charcoal aesthetic anchored by warm cinema-gold/amber accents, atmospheric hero artwork, crisp white typography, and monospace metadata badges.",
    routesExplored: ["Discover view", "Watchlist view", "Title detail modal/view"],
    highlights: [
      {
        label: "Live External API Data",
        detail: "Fetches official posters, IMDb IDs, Rotten Tomatoes scores, and Metascore ratings directly from OMDb API.",
      },
      {
        label: "Keyboard-Ready Search",
        detail: "Press / from anywhere to jump straight into search, paired with skeleton loaders while metadata arrives.",
      },
      {
        label: "Curated Discovery",
        detail: "Balances open-ended search with hand-picked genre collections so visitors always have an immediate starting point.",
      },
    ],
    serviceMatch: "Business Website",
  },
  {
    id: "renderscope",
    index: "04",
    slug: "renderscope",
    title: "RenderScope",
    subtitle: "Frontend performance intelligence & Core Web Vitals workspace",
    category: "Developer Tools",
    status: "Live",
    liveUrl: "https://renderscope-kohl.vercel.app/",
    displayUrl: "renderscope-kohl.vercel.app",
    image: "/showcase/renderscope.png",
    imageAlt:
      "Live screenshot of RenderScope showing the dark navy hero See what slows your frontend down. beside an Orbit Web sample dashboard preview with a 94 Performance gauge, Score trend chart, and LCP/INP/CLS cards",
    dataNote:
      "Interactive sample workspace — no account required; simulated audits are saved in the browser.",
    palette: {
      surface: "#0B0E17",
      ink: "#F8FAFC",
      accent: "#7C3AED",
    },
    summary:
      "A developer-focused web workspace for tracking Core Web Vitals, inspecting request waterfalls, identifying oversized assets, and comparing rendering performance snapshots across routes.",
    overview:
      "RenderScope turns abstract performance scores into actionable next steps. Its interactive workspace guides developers from top-level Web Vitals gauges (LCP, INP, CLS) down to request waterfalls and route-by-route snapshot comparisons — with simulated audits persisted right in the browser.",
    keyFeatures: [
      "Interactive Performance Overview dashboard displaying a 94 Performance gauge, Score trend chart, and Core Web Vitals cards (LCP, INP, CLS)",
      "Core Web Vitals view (/vitals) tracking loading, responsiveness, and visual stability changes between audits",
      "Resource Analyzer (/resources) to inspect request waterfalls, spot oversized assets, and trace render-blocking files",
      "Route Comparison (/compare) to compare routes and audit snapshots to confirm optimization wins or regressions",
      "Zero-login interactive workspace saving simulated audits directly in the browser",
    ],
    verifiedTech: [
      "Browser-saved simulated audits",
      "Interactive SVG data charts",
      "Deployed on Vercel",
    ],
    visualIdentity:
      "Dark navy/slate developer interface accented with crisp violet highlights, subtle ambient glow behind the sample dashboard frame, emerald metric status dots, and clean monospace route labels.",
    routesExplored: ["/dashboard", "/vitals", "/resources", "/compare", "/#toolkit"],
    highlights: [
      {
        label: "Symptom-to-Fix Flow",
        detail: "Structured specifically to take developers from a high-level score directly to the asset or route causing slowdowns.",
      },
      {
        label: "Zero Onboarding Friction",
        detail: "Visitors can open the full dashboard immediately without creating an account or linking a repo.",
      },
      {
        label: "Focused Developer UX",
        detail: "Clear monochrome/violet visual restraint keeps metrics like LCP, INP, and CLS effortless to read at a glance.",
      },
    ],
    serviceMatch: "Web App / SaaS",
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Discovery & Planning",
  "Dashboards & Terminals",
  "Developer Tools",
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
