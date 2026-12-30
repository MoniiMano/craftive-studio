export interface Service {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  businessProblem: string;
  whatIDeliver: string[];
  whoBenefits: string;
  engagementShape: string;
  typicalTimeline: string;
  stackHighlights: string[];
}

export interface ProcessStage {
  index: string;
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  clientTouchpoint: string;
  riskReduced: string;
}
