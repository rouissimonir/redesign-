import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import type {
  GitHubProject,
  ProjectCategory,
  ProjectSortBy,
  RoutePath,
} from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';
import { filterAndSortProjects, formatIsoDate } from '../utils/portfolioLogic';
import { MediaFrame } from './MediaFrame';

interface ProjectsPageProps {
  projects: GitHubProject[];
  syncState: 'idle' | 'syncing' | 'synced' | 'offline';
  onSyncGitHub: () => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onInspectProject: (project: GitHubProject) => void;
  onNavigate: (path: RoutePath) => void;
}

const CATEGORY_TABS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All projects' },
  { id: 'java-spring', label: 'Java & Spring' },
  { id: 'ai-systems', label: 'AI & Systems' },
  { id: 'typescript-web', label: 'TypeScript & Web' },
  { id: 'archive', label: 'Archive' },
];

export function ProjectsPage({
  projects,
  syncState,
  onSyncGitHub,
  savedIds,
  onToggleSave,
  onInspectProject,
  onNavigate,
}: ProjectsPageProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<ProjectSortBy>('featured');
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(projects, {
        category,
        query,
        sortBy,
        savedOnly,
        savedIds,
      }),
    [projects, category, query, sortBy, savedOnly, savedIds]
  );

  const savedProjectCount = useMemo(
    () => projects.filter((p) => savedIds.includes(p.id)).length,
    [projects, savedIds]
  );

  const visualSpotlight = useMemo(() => {
    const withImages = filteredProjects.filter((p) => Boolean(p.image));
    return withImages.length === 2 ? withImages : [];
  }, [filteredProjects]);

  const gridProjects = useMemo(() => {
    if (visualSpotlight.length === 0) return filteredProjects;
    const spotlightSet = new Set(visualSpotlight.map((p) => p.id));
    return filteredProjects.filter((p) => !spotlightSet.has(p.id));
  }, [filteredProjects, visualSpotlight]);

  const clearFilters = () => {
    setCategory('all');
    setQuery('');
    setSavedOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-24 sm:px-8 lg:pt-16">
      {/* Page Header */}
      <section className="border-b border-white/[0.08] pb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93C]">
              GitHub archive · {PROFILE.githubHandle}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#F4F3EE]">
              GitHub projects I have built and shipped
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B5B5C0]">
              A curated and live-synced directory of my repositories—from Java & Spring Boot microservices and AI ledger reconciliation agents to TypeScript tools and earlier archival work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSyncGitHub}
              disabled={syncState === 'syncing'}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-[#D6D5CE] transition-colors hover:bg-white/[0.06] hover:text-[#F4F3EE] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`h-4 w-4 ${syncState === 'syncing' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{syncState === 'syncing' ? 'Syncing…' : 'Refresh GitHub'}</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
            >
              <span>github.com/{PROFILE.githubHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#9E9EA9] tabular-nums">
          <span>
            Showing {filteredProjects.length} of {projects.length} repositories
            {syncState === 'synced' ? ' · Synced with GitHub API' : ''}
            {syncState === 'offline' ? ' · Curated catalog' : ''}
          </span>
          <a
            href="/builds"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/builds');
            }}
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#E5A93C]"
          >
            <span>Looking for interactive prototypes? Visit /builds</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Filter, Search & Sort Controls */}
      <section aria-label="Filter GitHub projects" className="py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#101014] p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#E5A93C] text-[#0B0B0E] font-semibold'
                      : 'text-[#9E9EA9] hover:text-[#F4F3EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#787886]"
                aria-hidden="true"
              />
              <label htmlFor="project-search" className="sr-only">
                Search GitHub projects
              </label>
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repos or stack..."
                className="min-h-[42px] w-full rounded-lg border border-white/[0.1] bg-[#101014] py-2 pr-9 pl-10 text-sm text-[#F4F3EE] placeholder:text-[#787886] transition-colors focus:border-[#E5A93C] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#9E9EA9] hover:text-[#F4F3EE]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative">
              <label htmlFor="project-sort" className="sr-only">
                Sort projects
              </label>
              <select
                id="project-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ProjectSortBy)}
                className="min-h-[42px] appearance-none rounded-lg border border-white/[0.1] bg-[#101014] py-2 pr-9 pl-3.5 text-sm text-[#D6D5CE] transition-colors focus:border-[#E5A93C] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="updated">Sort: Recently updated</option>
                <option value="name">Sort: Name A–Z</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#9E9EA9]"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                savedOnly
                  ? 'border-[#E5A93C]/50 bg-[#E5A93C]/12 text-[#F2BE5A]'
                  : 'border-white/[0.1] bg-[#101014] text-[#D6D5CE] hover:text-[#F4F3EE]'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${savedOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">
                Saved{savedProjectCount > 0 ? ` (${savedProjectCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-[#F4F3EE]">
            No repositories match your filters
          </h2>
          <p className="mt-2 text-sm text-[#9E9EA9]">
            Try broadening your search terms or clearing the active category filter.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#F2BE5A]"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Symmetrical 2-Column Visual Spotlight */}
          {visualSpotlight.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visualSpotlight.map((project) => {
                const isSaved = savedIds.includes(project.id);
                return (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-colors duration-200 hover:border-white/[0.18]"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt || project.displayName}
                        fallbackTitle={project.displayName}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-mono text-xs text-[#9E9EA9] truncate">
                            {project.owner}/{project.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleSave(project.id)}
                            aria-pressed={isSaved}
                            aria-label={
                              isSaved
                                ? `Remove ${project.displayName} from shortlist`
                                : `Save ${project.displayName} to shortlist`
                            }
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSaved
                                ? 'border-[#E5A93C]/50 bg-[#E5A93C]/12 text-[#F2BE5A]'
                                : 'border-white/[0.08] text-[#9E9EA9] hover:border-white/[0.18] hover:text-[#F4F3EE]'
                            }`}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F3EE]">
                          {project.displayName}
                        </h2>

                        <div className="mt-2 flex flex-wrap items-center gap-x-2 font-mono text-xs text-[#9E9EA9] tabular-nums">
                          <span>{project.language}</span>
                          <span aria-hidden="true">·</span>
                          <span>Updated {formatIsoDate(project.updatedAt)}</span>
                          {project.stars > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>
                                {project.stars} star{project.stars === 1 ? '' : 's'}
                              </span>
                            </>
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#B5B5C0]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/[0.07] pt-4">
                        <p className="text-xs text-[#8D8D9A]">
                          {project.stack.join(' · ')}
                        </p>
                        <div className="mt-4 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => onInspectProject(project)}
                            aria-label={`Inspect architecture details for ${project.displayName}`}
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.displayName} on GitHub`}
                            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                          >
                            <span>Source</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Uniform 3-Column Repository Grid (Zero Mixed-Height Void) */}
          {gridProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridProjects.map((project) => {
                const isSaved = savedIds.includes(project.id);
                return (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101014] p-6 transition-colors duration-200 hover:border-white/[0.18]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-mono text-xs text-[#9E9EA9] truncate">
                          {project.owner}/{project.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSave(project.id)}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Remove ${project.displayName} from shortlist`
                              : `Save ${project.displayName} to shortlist`
                          }
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSaved
                              ? 'border-[#E5A93C]/50 bg-[#E5A93C]/12 text-[#F2BE5A]'
                              : 'border-white/[0.08] text-[#9E9EA9] hover:border-white/[0.18] hover:text-[#F4F3EE]'
                          }`}
                        >
                          <Bookmark
                            className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F4F3EE]">
                        {project.displayName}
                      </h2>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 font-mono text-xs text-[#9E9EA9] tabular-nums">
                        <span>{project.language}</span>
                        <span aria-hidden="true">·</span>
                        <span>Updated {formatIsoDate(project.updatedAt)}</span>
                        {project.stars > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {project.stars} star{project.stars === 1 ? '' : 's'}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#B5B5C0]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.07] pt-4">
                      <p className="text-xs text-[#8D8D9A]">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onInspectProject(project)}
                          aria-label={`Inspect architecture details for ${project.displayName}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.displayName} on GitHub`}
                          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                        >
                          <span>Source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
