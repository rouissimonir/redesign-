import type {
  BuildCategory,
  BuildItem,
  ContactFormData,
  ContactValidationResult,
  GitHubApiRepo,
  GitHubProject,
  ProjectCategory,
  ProjectSortBy,
  RoutePath,
} from '../types/portfolio';

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.trim().replace(/\/+$/, '') || '/';
  if (cleaned === '/projects') return '/projects';
  if (cleaned === '/builds') return '/builds';
  return '/';
}

export function inferProjectCategory(repo: GitHubApiRepo): Exclude<ProjectCategory, 'all'> {
  const haystack = `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''}`.toLowerCase();
  if (
    haystack.includes('agent') ||
    haystack.includes('langgraph') ||
    haystack.includes('rag') ||
    haystack.includes('pgvector') ||
    haystack.includes('ai-') ||
    haystack.includes('llm')
  ) {
    return 'ai-systems';
  }
  if (
    (repo.language ?? '').toLowerCase() === 'java' ||
    haystack.includes('spring') ||
    haystack.includes('microservice') ||
    haystack.includes('shopify')
  ) {
    return 'java-spring';
  }
  return 'typescript-web';
}

export function formatRepoDisplayName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function mergeGitHubRepos(
  curated: GitHubProject[],
  apiRepos: GitHubApiRepo[]
): GitHubProject[] {
  const byKey = new Map<string, GitHubProject>();
  for (const item of curated) {
    byKey.set(`${item.owner}/${item.name}`.toLowerCase(), { ...item });
  }

  for (const repo of apiRepos) {
    if (!repo || !repo.name) continue;
    // Skip empty placeholder portfolio mirror if already represented
    if (repo.name === 'Monir-Rouissi-Portfolio' && !repo.language) continue;
    const key = `rouissimonir/${repo.name}`.toLowerCase();
    const existing = byKey.get(key);

    if (existing) {
      byKey.set(key, {
        ...existing,
        stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : existing.stars,
        forks: typeof repo.forks_count === 'number' ? repo.forks_count : existing.forks,
        updatedAt: repo.pushed_at || repo.updated_at || existing.updatedAt,
        defaultBranch: repo.default_branch || existing.defaultBranch,
        homepageUrl: repo.homepage || existing.homepageUrl,
        description:
          repo.description && repo.description.length > 24 && !existing.featured
            ? repo.description
            : existing.description,
      });
    } else if (!repo.fork) {
      const language = repo.language || 'Code';
      byKey.set(key, {
        id: `rouissimonir/${repo.name}`,
        name: repo.name,
        displayName: formatRepoDisplayName(repo.name),
        owner: 'rouissimonir',
        description:
          repo.description && repo.description.toLowerCase() !== repo.name.toLowerCase()
            ? repo.description
            : `Public ${language} repository from Monir Rouissi’s GitHub workspace.`,
        category: inferProjectCategory(repo),
        language,
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        updatedAt: repo.pushed_at || repo.updated_at || '2026-09-01T00:00:00Z',
        defaultBranch: repo.default_branch || 'main',
        repoUrl: repo.html_url || `https://github.com/rouissimonir/${repo.name}`,
        homepageUrl: repo.homepage || undefined,
        featured: false,
        isFork: Boolean(repo.fork),
        stack: [language, 'GitHub'],
        highlights: ['Live repository synced directly from github.com/rouissimonir.'],
      });
    }
  }

  return Array.from(byKey.values());
}

export interface ProjectFilterOptions {
  category: ProjectCategory;
  query: string;
  sortBy: ProjectSortBy;
  savedOnly: boolean;
  savedIds: string[];
}

export function filterAndSortProjects(
  projects: GitHubProject[],
  options: ProjectFilterOptions
): GitHubProject[] {
  const q = options.query.trim().toLowerCase();
  const savedSet = new Set(options.savedIds);

  const filtered = projects.filter((project) => {
    if (options.category !== 'all' && project.category !== options.category) {
      return false;
    }
    if (options.savedOnly && !savedSet.has(project.id)) {
      return false;
    }
    if (q) {
      const searchable = [
        project.name,
        project.displayName,
        project.description,
        project.language,
        project.owner,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'name') {
      return a.displayName.localeCompare(b.displayName);
    }
    if (options.sortBy === 'updated') {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    }
    // Featured first, then stars, then updatedAt
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.stars !== b.stars) return b.stars - a.stars;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

export interface BuildFilterOptions {
  category: BuildCategory;
  query: string;
  savedOnly: boolean;
  savedIds: string[];
}

export function filterBuilds(
  builds: BuildItem[],
  options: BuildFilterOptions
): BuildItem[] {
  const q = options.query.trim().toLowerCase();
  const savedSet = new Set(options.savedIds);

  return builds.filter((build) => {
    if (options.category !== 'all' && build.category !== options.category) {
      return false;
    }
    if (options.savedOnly && !savedSet.has(build.id)) {
      return false;
    }
    if (q) {
      const searchable = [
        build.title,
        build.subtitle,
        build.summary,
        build.language,
        ...build.stack,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.subject.trim() || data.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!data.message.trim() || data.message.trim().length < 12) {
    errors.message = 'Please include a brief note (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipient: string, data: ContactFormData): string {
  const body = `From: ${data.name.trim()} (${data.email.trim()})\n\n${data.message.trim()}`;
  const params = new URLSearchParams({
    subject: data.subject.trim(),
    body,
  });
  return `mailto:${recipient}?${params.toString()}`;
}

export function formatIsoDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '2026';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
