export type ProjectCategory =
  | "All"
  | "Discovery & Planning"
  | "Dashboards & Terminals"
  | "Developer Tools";

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  status: "Live";
  liveUrl: string;
  displayUrl: string;
  image: string;
  imageAlt: string;
  dataNote?: string;
  palette: {
    surface: string;
    ink: string;
    accent: string;
  };
  summary: string;
  overview: string;
  keyFeatures: string[];
  verifiedTech: string[];
  visualIdentity: string;
  routesExplored: string[];
  highlights: ProjectHighlight[];
  serviceMatch: string;
}
