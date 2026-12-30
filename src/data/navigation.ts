export interface NavLinkItem {
  index: string;
  label: string;
  href: string;
  description: string;
  sectionId?: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  {
    index: "01",
    label: "Home",
    href: "/#home",
    description: "What I build, who I help, and how to get started",
    sectionId: "home",
  },
  {
    index: "02",
    label: "About",
    href: "/#about",
    description: "Why working directly with one developer saves time and risk",
    sectionId: "about",
  },
  {
    index: "03",
    label: "Services",
    href: "/services",
    description: "Websites, web apps, redesigns, AI features & FAQs",
    sectionId: "services",
  },
  {
    index: "04",
    label: "Work",
    href: "/work",
    description: "Four live web applications with real previews and links",
    sectionId: "work",
  },
  {
    index: "05",
    label: "Process",
    href: "/#process",
    description: "Seven clear steps from first conversation to launch support",
    sectionId: "process",
  },
  {
    index: "06",
    label: "Contact",
    href: "/contact",
    description: "Send a quick project note or email vmoniimano@gmail.com",
    sectionId: "contact",
  },
];

export const SECTION_CHAPTERS = [
  { id: "home", index: "01", label: "Home" },
  { id: "about", index: "02", label: "About" },
  { id: "services", index: "03", label: "Services" },
  { id: "work", index: "04", label: "Work" },
  { id: "process", index: "05", label: "Process" },
  { id: "contact", index: "06", label: "Contact" },
] as const;
