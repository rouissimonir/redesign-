import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Search, X } from 'lucide-react';
import type { BuildItem, GitHubProject, RoutePath, SystemCaseStudy } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface QuickNavPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: RoutePath, hash?: string) => void;
  systems: SystemCaseStudy[];
  projects: GitHubProject[];
  builds: BuildItem[];
  onInspectSystem: (system: SystemCaseStudy) => void;
  onInspectProject: (project: GitHubProject) => void;
  onInspectBuild: (build: BuildItem) => void;
}

interface PaletteEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  action: () => void;
}

export function QuickNavPalette({
  open,
  onClose,
  onNavigate,
  systems,
  projects,
  builds,
  onInspectSystem,
  onInspectProject,
  onInspectBuild,
}: QuickNavPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const routes: PaletteEntry[] = [
      {
        id: 'route-home',
        group: 'Pages',
        title: 'Home Overview',
        subtitle: 'Selected systems, career timeline, and contact',
        action: () => {
          onNavigate('/');
          onClose();
        },
      },
      {
        id: 'route-projects',
        group: 'Pages',
        title: 'GitHub Projects (/projects)',
        subtitle: 'Searchable archive of Java, Spring Boot, AI, and TypeScript repositories',
        action: () => {
          onNavigate('/projects');
          onClose();
        },
      },
      {
        id: 'route-builds',
        group: 'Pages',
        title: 'Builds & Prototypes (/builds)',
        subtitle: 'Interactive experiments, AI agents, game loops, and audio tools',
        action: () => {
          onNavigate('/builds');
          onClose();
        },
      },
      {
        id: 'route-contact',
        group: 'Pages',
        title: 'Contact & Inquiry',
        subtitle: PROFILE.email,
        action: () => {
          onNavigate('/', '#contact');
          onClose();
        },
      },
    ];

    const systemEntries: PaletteEntry[] = systems.map((sys) => ({
      id: `sys-${sys.id}`,
      group: 'Selected Systems',
      title: sys.title,
      subtitle: `${sys.domain} · ${sys.stack.slice(0, 3).join(' · ')}`,
      action: () => {
        onInspectSystem(sys);
        onClose();
      },
    }));

    const projectEntries: PaletteEntry[] = projects.slice(0, 8).map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'GitHub Projects',
      title: proj.displayName,
      subtitle: `${proj.owner}/${proj.name} · ${proj.language}`,
      action: () => {
        onNavigate('/projects');
        onInspectProject(proj);
        onClose();
      },
    }));

    const buildEntries: PaletteEntry[] = builds.slice(0, 6).map((build) => ({
      id: `build-${build.id}`,
      group: 'Builds',
      title: build.title,
      subtitle: `${build.status} · ${build.language}`,
      action: () => {
        onNavigate('/builds');
        onInspectBuild(build);
        onClose();
      },
    }));

    return [...routes, ...systemEntries, ...projectEntries, ...buildEntries];
  }, [systems, projects, builds, onNavigate, onClose, onInspectSystem, onInspectProject, onInspectBuild]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.subtitle.toLowerCase().includes(q) ||
          entry.group.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [entries, query]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="animate-backdrop-enter fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101014] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#9E9EA9]" aria-hidden="true" />
          <label htmlFor="quick-nav-search" className="sr-only">
            Jump to a page, project, or build
          </label>
          <input
            ref={inputRef}
            id="quick-nav-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, GitHub project, or build..."
            className="w-full bg-transparent text-sm text-[#F4F3EE] placeholder:text-[#787886] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#9E9EA9] transition-colors hover:bg-white/[0.06] hover:text-[#F4F3EE]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#9E9EA9]">
              No matching destinations for “{query}”.
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={entry.action}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-white/[0.06]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-[#F4F3EE]">
                          {entry.title}
                        </span>
                        <span className="text-xs text-[#787886]">
                          · {entry.group}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#9E9EA9]">
                        {entry.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#787886]" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0B0B0F] px-4 py-3 text-xs text-[#9E9EA9]">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[#D6D5CE] transition-colors hover:text-[#E5A93C]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
                <span>Email copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy {PROFILE.email}</span>
              </>
            )}
          </button>
          <span className="font-mono text-[11px] text-[#787886]">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
