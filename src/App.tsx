import { useCallback, useEffect, useState } from 'react';
import type {
  BuildItem,
  GitHubApiRepo,
  GitHubProject,
  InspectorItem,
  RoutePath,
  SystemCaseStudy,
} from './types/portfolio';
import {
  BUILDS_CATALOG,
  CURATED_GITHUB_PROJECTS,
  PROFILE,
  SELECTED_SYSTEMS,
} from './data/portfolioData';
import {
  formatIsoDate,
  mergeGitHubRepos,
  normalizeRoute,
} from './utils/portfolioLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProjectsPage } from './components/ProjectsPage';
import { BuildsPage } from './components/BuildsPage';
import { InspectorModal } from './components/InspectorModal';
import { QuickNavPalette } from './components/QuickNavPalette';

const SAVED_STORAGE_KEY = 'monir-portfolio-saved-v1';

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [projects, setProjects] = useState<GitHubProject[]>(CURATED_GITHUB_PROJECTS);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'offline'>('idle');
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [inspectedItem, setInspectedItem] = useState<InspectorItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keyboard shortcut (Cmd/Ctrl + K) for Quick Navigation Palette
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Persist shortlist bookmarks
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [savedIds]);

  const syncGitHubRepos = useCallback(async () => {
    setSyncState('syncing');
    try {
      const response = await fetch(
        `https://api.github.com/users/${PROFILE.githubHandle}/repos?per_page=100&sort=updated`,
        {
          headers: { Accept: 'application/vnd.github+json' },
        }
      );
      if (!response.ok) {
        setSyncState('offline');
        return;
      }
      const data = (await response.json()) as GitHubApiRepo[];
      if (Array.isArray(data)) {
        setProjects(mergeGitHubRepos(CURATED_GITHUB_PROJECTS, data));
        setSyncState('synced');
      } else {
        setSyncState('offline');
      }
    } catch {
      setSyncState('offline');
    }
  }, []);

  // Hydrate GitHub repos once on mount without blocking initial render
  useEffect(() => {
    void syncGitHubRepos();
  }, [syncGitHubRepos]);

  // Update document title on route change
  useEffect(() => {
    if (route === '/projects') {
      document.title = 'Projects — Monir Rouissi';
    } else if (route === '/builds') {
      document.title = 'Builds — Monir Rouissi';
    } else {
      document.title = 'Monir Rouissi — Software Engineer Portfolio';
    }
  }, [route]);

  const handleNavigate = useCallback((path: RoutePath, hash?: string) => {
    const normalized = normalizeRoute(path);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(normalized);

    if (hash) {
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const targetEl = document.getElementById(id);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleInspectSystem = useCallback((system: SystemCaseStudy) => {
    setInspectedItem({
      kind: 'system',
      id: system.id,
      kicker: `${system.index} · ${system.domain}`,
      title: system.title,
      subtitle: `${system.domain} · ${system.year}`,
      summary: system.summary,
      meta: [system.year, system.domain],
      sections: [
        { heading: 'Problem context', body: system.problem },
        { heading: 'System architecture', body: system.architecture },
        { heading: 'Key engineering decisions', bullets: system.decisions },
        { heading: 'Contribution', body: system.contribution },
      ],
      stack: system.stack,
      repoUrl: system.repoUrl,
      image: system.image,
      imageAlt: system.imageAlt,
    });
  }, []);

  const handleInspectProject = useCallback((project: GitHubProject) => {
    const meta = [
      project.language,
      `Branch: ${project.defaultBranch}`,
      `Updated ${formatIsoDate(project.updatedAt)}`,
    ];
    if (project.stars > 0) {
      meta.push(`${project.stars} star${project.stars === 1 ? '' : 's'}`);
    }
    setInspectedItem({
      kind: 'project',
      id: project.id,
      kicker: `GitHub repository · ${project.owner}/${project.name}`,
      title: project.displayName,
      subtitle: `${project.owner}/${project.name}`,
      summary: project.description,
      meta,
      sections: [
        {
          heading: 'Architecture & repository highlights',
          bullets: project.highlights,
        },
      ],
      stack: project.stack,
      repoUrl: project.repoUrl,
      homepageUrl: project.homepageUrl,
      image: project.image,
      imageAlt: project.imageAlt,
      saveableId: project.id,
    });
  }, []);

  const handleInspectBuild = useCallback((build: BuildItem) => {
    setInspectedItem({
      kind: 'build',
      id: build.id,
      kicker: `Builds lab · ${build.status}`,
      title: build.title,
      subtitle: build.subtitle,
      summary: build.summary,
      meta: [build.date, build.language, build.status],
      sections:
        build.sections && build.sections.length > 0
          ? build.sections
          : [
              {
                heading: 'Build notes',
                bullets: build.notes,
              },
            ],
      stack: build.stack,
      repoUrl: build.repoUrl,
      appStoreUrl: build.appStoreUrl,
      image: build.image,
      imageAlt: build.imageAlt,
      imageFit: build.imageFit,
      saveableId: build.id,
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#070709] text-[#F4F3EE]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#E5A93C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0E]"
      >
        Skip to content
      </a>

      <Header currentRoute={route} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        <div key={route} className="animate-page-enter">
          {route === '/' && (
            <HomePage
              onNavigate={handleNavigate}
              onInspectSystem={handleInspectSystem}
              onInspectBuild={handleInspectBuild}
              onOpenPalette={() => setPaletteOpen(true)}
              repoCount={projects.length}
            />
          )}

          {route === '/projects' && (
            <ProjectsPage
              projects={projects}
              syncState={syncState}
              onSyncGitHub={() => void syncGitHubRepos()}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onInspectProject={handleInspectProject}
              onNavigate={handleNavigate}
            />
          )}

          {route === '/builds' && (
            <BuildsPage
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onInspectBuild={handleInspectBuild}
              onNavigate={handleNavigate}
            />
          )}
        </div>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <InspectorModal
        item={inspectedItem}
        isSaved={Boolean(inspectedItem?.saveableId && savedIds.includes(inspectedItem.saveableId))}
        onToggleSave={handleToggleSave}
        onClose={() => setInspectedItem(null)}
      />

      <QuickNavPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        systems={SELECTED_SYSTEMS}
        projects={projects}
        builds={BUILDS_CATALOG}
        onInspectSystem={handleInspectSystem}
        onInspectProject={handleInspectProject}
        onInspectBuild={handleInspectBuild}
      />
    </div>
  );
}
