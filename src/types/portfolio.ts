export type RoutePath = '/' | '/projects' | '/builds';

export type ProjectCategory = 'all' | 'java-spring' | 'typescript-web' | 'ai-systems' | 'archive';

export type ProjectSortBy = 'featured' | 'updated' | 'name';

export type BuildCategory = 'all' | 'ai-tools' | 'games' | 'interactive';

export interface SystemCaseStudy {
  id: string;
  index: string;
  domain: string;
  title: string;
  summary: string;
  problem: string;
  architecture: string;
  decisions: string[];
  contribution: string;
  stack: string[];
  year: string;
  image?: string;
  imageAlt?: string;
  repoUrl?: string;
  featuredSpan?: 'wide' | 'standard';
}

export interface GitHubProject {
  id: string;
  name: string;
  displayName: string;
  owner: 'rouissimonir' | 'mounirrouissi';
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
  defaultBranch: string;
  repoUrl: string;
  homepageUrl?: string;
  featured: boolean;
  isFork?: boolean;
  stack: string[];
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

export interface GitHubApiRepo {
  name: string;
  full_name?: string;
  description: string | null;
  language: string | null;
  stargazers_count?: number;
  forks_count?: number;
  fork?: boolean;
  homepage?: string | null;
  pushed_at?: string;
  updated_at?: string;
  html_url?: string;
  default_branch?: string;
}

export interface BuildItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<BuildCategory, 'all'>;
  status: string;
  date: string;
  language: string;
  stack: string[];
  summary: string;
  notes: string[];
  sections?: Array<{
    heading: string;
    body?: string;
    bullets?: string[];
  }>;
  repoUrl?: string;
  appStoreUrl?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'icon';
  spotlight?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  context: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CapabilityGroup {
  id: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  year: string;
}

export interface InspectorItem {
  kind: 'system' | 'project' | 'build';
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  sections: Array<{
    heading: string;
    body?: string;
    bullets?: string[];
  }>;
  meta: string[];
  stack: string[];
  repoUrl?: string;
  appStoreUrl?: string;
  homepageUrl?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'icon';
  saveableId?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}
