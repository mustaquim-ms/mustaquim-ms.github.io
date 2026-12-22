export type SkillCategory = 'Infrastructure' | 'Cybersecurity' | 'AIOps' | 'Cloud';

export interface SkillItem {
  id: string;
  name: string;
  percentage: number;
  category: SkillCategory;
  iconName: string;
  tags: string[];
  summary?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory = 'Cybersecurity' | 'Web & SaaS' | 'Systems & Net';

export interface BlueprintStep {
  stage: string;
  title: string;
  detail: string;
  accent?: 'emerald' | 'gold' | 'sky';
}

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  title: string;
  tags: string[];
  description: string;
  architectureHighlights?: string[];
  architectureFlow?: BlueprintStep[];
  image: string;
  fallbackImage?: string;
  liveUrl?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  featured?: boolean;
  metrics?: ProjectMetric[];
}

export type DeploymentProject = ProjectItem;

export interface ResearchPaper {
  id: string;
  badge: string;
  title: string;
  description: string;
  keyFindings?: string[];
  bibtex?: string;
  doi: string;
  url: string;
}

export interface CareerExperience {
  id: string;
  period: string;
  company: string;
  role: string;
  location?: string;
  description: string;
  keyHighlight?: string;
  responsibilities: string[];
  techStack?: string[];
}

export interface Certification {
  id: string;
  issuer: string;
  title: string;
  image: string;
  verifyUrl: string;
  credentialId: string;
  year?: string;
  accentColor?: string;
  badgeTag?: string;
}

export type CertificationItem = Certification;

export interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  status: string;
  category?: string;
  tier?: string;
  description: string;
  features?: string[];
  image?: string;
  fallbackImage?: string;
  tags: string[];
  url: string;
}

export interface BlogPost {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  url: string;
}
