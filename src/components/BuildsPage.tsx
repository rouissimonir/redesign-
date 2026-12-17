import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import type { BuildCategory, BuildItem, RoutePath } from '../types/portfolio';
import { BUILDS_CATALOG } from '../data/portfolioData';
import { filterBuilds } from '../utils/portfolioLogic';
import { MediaFrame } from './MediaFrame';

interface BuildsPageProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onInspectBuild: (build: BuildItem) => void;
  onNavigate: (path: RoutePath) => void;
}

const BUILD_CATEGORIES: Array<{ id: BuildCategory; label: string }> = [
  { id: 'all', label: 'All builds' },
  { id: 'ai-tools', label: 'AI & Tools' },
  { id: 'games', label: 'Games & Worlds' },
  { id: 'interactive', label: 'Audio & Interactive' },
];

export function BuildsPage({
  savedIds,
  onToggleSave,
  onInspectBuild,
  onNavigate,
}: BuildsPageProps) {
  const [category, setCategory] = useState<BuildCategory>('all');
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');

  const filteredBuilds = useMemo(
    () =>
      filterBuilds(BUILDS_CATALOG, {
        category,
        query,
        savedOnly,
        savedIds,
      }),
    [category, query, savedOnly, savedIds]
  );

  const savedBuildCount = useMemo(
    () => BUILDS_CATALOG.filter((b) => savedIds.includes(b.id)).length,
    [savedIds]
  );

  const clearFilters = () => {
    setCategory('all');
    setQuery('');
    setSavedOnly(false);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-24 sm:px-8 lg:pt-16">
      {/* Header */}
      <section className="border-b border-white/[0.08] pb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93C]">Builds & experiments</p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#F4F3EE]">
              Hands-on builds, agents, and interactive prototypes
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B5B5C0]">
              A workshop log of systems I prototype outside enterprise delivery—ranging from LangGraph double-entry reconciliation agents to TypeScript physics arenas, island simulations, and browser audio sketchbooks.
            </p>
          </div>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-[#F4F3EE] transition-colors hover:bg-white/[0.06] whitespace-nowrap shrink-0"
          >
            <span>Browse all GitHub projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 font-mono text-xs text-[#9E9EA9] tabular-nums">
          {filteredBuilds.length} of {BUILDS_CATALOG.length} builds displayed
        </div>
      </section>

      {/* Toolbar */}
      <section aria-label="Filter builds" className="py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Build categories"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#101014] p-1"
          >
            {BUILD_CATEGORIES.map((tab) => {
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
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#787886]"
                aria-hidden="true"
              />
              <label htmlFor="builds-search" className="sr-only">
                Search builds
              </label>
              <input
                id="builds-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search builds..."
                className="min-h-[42px] w-full rounded-lg border border-white/[0.1] bg-[#101014] py-2 pr-9 pl-10 text-sm text-[#F4F3EE] placeholder:text-[#787886] transition-colors focus:border-[#E5A93C] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear build search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#9E9EA9] hover:text-[#F4F3EE]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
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
                Saved{savedBuildCount > 0 ? ` (${savedBuildCount})` : ''}
              </span>
            </button>

            <div
              role="group"
              aria-label="Layout view"
              className="flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#101014] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                aria-pressed={viewMode === 'gallery'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'gallery'
                    ? 'bg-white/[0.1] text-[#F4F3EE]'
                    : 'text-[#9E9EA9] hover:text-[#F4F3EE]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gallery</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'index'
                    ? 'bg-white/[0.1] text-[#F4F3EE]'
                    : 'text-[#9E9EA9] hover:text-[#F4F3EE]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      {filteredBuilds.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-[#F4F3EE]">
            No builds found for this filter
          </h2>
          <p className="mt-2 text-sm text-[#9E9EA9]">
            Reset the filters to see all AI tools, game loops, and interactive prototypes.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#F2BE5A]"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === 'gallery' ? (
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBuilds.map((build) => {
            const isSaved = savedIds.includes(build.id);
            return (
              <article
                key={build.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-colors duration-200 hover:border-white/[0.18]"
              >
                {build.image && (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08]">
                    <MediaFrame
                      src={build.image}
                      alt={build.imageAlt || build.title}
                      fallbackTitle={build.title}
                      className="h-full w-full"
                      fit={build.imageFit}
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-xs text-[#9E9EA9] tabular-nums">
                        {build.status} · {build.date}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSave(build.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Remove ${build.title} from shortlist`
                            : `Save ${build.title} to shortlist`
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
                      {build.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#D6D5CE]">
                      {build.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#9E9EA9]">
                      {build.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <p className="text-xs text-[#8D8D9A]">
                      {build.stack.join(' · ')}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onInspectBuild(build)}
                        aria-label={`Inspect build notes for ${build.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                      >
                        <span>Build notes</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {build.appStoreUrl ? (
                        <a
                          href={build.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Download ${build.title} on the App Store`}
                          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                        >
                          <span>App Store</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : build.repoUrl ? (
                        <a
                          href={build.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${build.title} repository on GitHub`}
                          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Compact Editorial Index View */
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {filteredBuilds.map((build) => {
            const isSaved = savedIds.includes(build.id);
            return (
              <article
                key={build.id}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-[#9E9EA9] tabular-nums">
                    <span>{build.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{build.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{build.language}</span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#F4F3EE]">
                    {build.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#9E9EA9]">{build.subtitle}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(build.id)}
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved
                        ? `Remove ${build.title} from shortlist`
                        : `Save ${build.title} to shortlist`
                    }
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                      isSaved
                        ? 'border-[#E5A93C]/50 bg-[#E5A93C]/12 text-[#F2BE5A]'
                        : 'border-white/[0.1] text-[#9E9EA9] hover:text-[#F4F3EE]'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectBuild(build)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-[#F4F3EE] transition-colors hover:bg-white/[0.06] whitespace-nowrap shrink-0"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {build.appStoreUrl ? (
                    <a
                      href={build.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Download ${build.title} on the App Store`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <span>App Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : build.repoUrl ? (
                    <a
                      href={build.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${build.title} on GitHub`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
