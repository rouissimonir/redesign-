import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Command,
  Copy,
  Mail,
} from 'lucide-react';
import type {
  BuildItem,
  ContactFormData,
  RoutePath,
  SystemCaseStudy,
} from '../types/portfolio';
import {
  BUILDS_CATALOG,
  CAPABILITY_GROUPS,
  EDUCATION_ITEMS,
  EXPERIENCE_PHOTOS,
  EXPERIENCE_TIMELINE,
  PORTFOLIO_ASSETS,
  PROFILE,
  SELECTED_SYSTEMS,
  WORK_PRINCIPLES,
} from '../data/portfolioData';
import { buildMailtoHref, validateContactForm } from '../utils/portfolioLogic';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onInspectSystem: (system: SystemCaseStudy) => void;
  onInspectBuild: (build: BuildItem) => void;
  onOpenPalette: () => void;
  repoCount: number;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function HomePage({
  onNavigate,
  onInspectSystem,
  onInspectBuild,
  onOpenPalette,
  repoCount,
}: HomePageProps) {
  const [expandedRoleId, setExpandedRoleId] = useState<string>(EXPERIENCE_TIMELINE[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const spotlightBuilds = BUILDS_CATALOG.filter((b) => b.spotlight).slice(0, 3);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    setSubmittedData({ ...formData });
  };

  const handleCopyInquiry = async () => {
    if (!submittedData) return;
    const summaryText = `To: ${PROFILE.email}\nFrom: ${submittedData.name} (${submittedData.email})\nSubject: ${submittedData.subject}\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedInquiry(true);
      window.setTimeout(() => setCopiedInquiry(false), 2000);
    } catch {
      setCopiedInquiry(false);
    }
  };

  const metrics = [
    PROFILE.metrics[0],
    PROFILE.metrics[1],
    {
      value: String(repoCount).padStart(2, '0'),
      label: 'GitHub repositories',
      detail: 'Distributed services, AI agents, and interactive builds',
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {/* Split-Screen Editorial Hero */}
      <section className="pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#9E9EA9]">
                {PROFILE.role} · {PROFILE.availability}
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,4.1rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F3EE]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B8C4] sm:text-[17px]">
                {PROFILE.lead}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E5A93C] px-5 py-2.5 text-sm font-semibold text-[#0B0B0E] transition-colors duration-150 hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
              >
                <span>Explore GitHub projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/builds"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/builds');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-[#F4F3EE] transition-colors duration-150 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
              >
                <span>Open builds lab</span>
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm text-[#9E9EA9] transition-colors duration-150 hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick jump</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-[320px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101014] sm:h-[380px] lg:h-full lg:min-h-[380px]">
              <MediaFrame
                src={PORTFOLIO_ASSETS.heroSculpture}
                alt="Monolithic dark anodized aluminum and obsidian glass architectural sculpture with warm brass structural joints"
                fallbackTitle="Systems Architecture"
                className="h-full w-full"
                priority
              />
            </div>
          </div>
        </div>

        {/* Full-Width Key Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => (
            <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="font-mono text-3xl font-medium tracking-tight text-[#F4F3EE] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#D6D5CE]">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#9E9EA9]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Featured Projects & Systems Section */}
      <section id="projects" className="border-t border-white/[0.08] py-20 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93C]">Selected projects</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Production systems and engineering briefs
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9E9EA9]">
              Enterprise platforms and open-source architectures built across aviation, banking, knowledge retrieval, and distributed commerce. Select any system to inspect its decisions.
            </p>
          </div>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#F4F3EE] transition-colors hover:text-[#E5A93C] whitespace-nowrap shrink-0"
          >
            <span>All GitHub projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Balanced Editorial Bento Architecture */}
        <div className="mt-12 space-y-6">
          {/* Flagship Horizontal Split Card */}
          {(() => {
            const flagship = SELECTED_SYSTEMS[0];
            return (
              <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-colors duration-200 hover:border-white/[0.18] lg:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden border-b border-white/[0.08] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0">
                  <MediaFrame
                    src={flagship.image}
                    alt={flagship.imageAlt || flagship.title}
                    fallbackTitle={flagship.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-[#9E9EA9]">
                      <span className="font-mono tabular-nums">
                        {flagship.index} · {flagship.domain}
                      </span>
                      <span className="font-mono tabular-nums">{flagship.year}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F4F3EE] sm:text-3xl">
                      {flagship.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5B5C0]">
                      {flagship.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <p className="text-xs leading-relaxed text-[#9E9EA9]">
                      {flagship.stack.join(' · ')}
                    </p>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onInspectSystem(flagship)}
                        aria-label={`Inspect technical brief for ${flagship.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                      >
                        <span>Inspect brief</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })()}

          {/* Symmetrical 2-Column Visual Showcase Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SELECTED_SYSTEMS.slice(1, 3).map((system) => (
              <article
                key={system.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-colors duration-200 hover:border-white/[0.18]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                  <MediaFrame
                    src={system.image}
                    alt={system.imageAlt || system.title}
                    fallbackTitle={system.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-[#9E9EA9]">
                      <span className="font-mono tabular-nums">
                        {system.index} · {system.domain}
                      </span>
                      <span className="font-mono tabular-nums">{system.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F4F3EE] sm:text-2xl">
                      {system.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5B5C0]">
                      {system.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <p className="text-xs leading-relaxed text-[#9E9EA9]">
                      {system.stack.join(' · ')}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onInspectSystem(system)}
                        aria-label={`Inspect technical brief for ${system.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                      >
                        <span>Inspect brief</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {system.repoUrl && (
                        <a
                          href={system.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${system.title} repository on GitHub`}
                          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#9E9EA9] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Uniform 3-Column Typographic Briefs Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SELECTED_SYSTEMS.slice(3).map((system) => (
              <article
                key={system.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101014] p-6 transition-colors duration-200 hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#9E9EA9]">
                    <span className="font-mono tabular-nums">
                      {system.index} · {system.domain}
                    </span>
                    <span className="font-mono tabular-nums">{system.year}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F4F3EE]">
                    {system.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B5B5C0]">
                    {system.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <p className="text-xs leading-relaxed text-[#9E9EA9]">
                    {system.stack.join(' · ')}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onInspectSystem(system)}
                      aria-label={`Inspect technical brief for ${system.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <span>Inspect brief</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {system.repoUrl && (
                      <a
                        href={system.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${system.title} repository on GitHub`}
                        className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#9E9EA9] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Builds Preview Strip */}
      <section className="border-t border-white/[0.08] py-20 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93C]">Builds lab</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Prototypes, agents, and interactive builds
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9E9EA9]">
              Focused side builds where I test double-entry AI agents, TypeScript simulation loops, physics arenas, and browser audio tools.
            </p>
          </div>

          <a
            href="/builds"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/builds');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#F4F3EE] transition-colors hover:text-[#E5A93C] whitespace-nowrap shrink-0"
          >
            <span>Explore all builds</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {spotlightBuilds.map((build) => (
            <article
              key={build.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-colors duration-200 hover:border-white/[0.18]"
            >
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

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="font-mono text-xs text-[#9E9EA9] tabular-nums">
                    {build.status} · {build.date}
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F4F3EE]">
                    {build.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5B5C0]">
                    {build.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  {build.appStoreUrl ? (
                    <a
                      href={build.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#D6D5CE] transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                    >
                      <span>App Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#9E9EA9]">{build.language}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onInspectBuild(build)}
                    aria-label={`View build notes for ${build.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E5A93C] transition-colors hover:text-[#F2BE5A] whitespace-nowrap shrink-0"
                  >
                    <span>Build notes</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience, Capabilities & Principles */}
      <section id="experience" className="border-t border-white/[0.08] py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E5A93C]">Experience</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F3EE] sm:text-4xl">
            Five years across demanding domains
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#9E9EA9]">
            Systems should absorb complexity rather than pass it on to operators. Every role across aviation, banking, ticketing, and ERP has sharpened how I draw service boundaries and work with international teams.
          </p>
        </div>

        {/* Authentic Proof of Experience — Teams Behind the Work */}
        <div
          aria-label="Teams behind the work"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {EXPERIENCE_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                <MediaFrame
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.organization}
                  className="h-full w-full"
                  imgClassName={`${photo.positionClass} group-hover:scale-[1.02]`}
                />
              </div>
              <figcaption className="p-5 sm:p-6">
                <div className="font-mono text-xs text-[#E5A93C] tabular-nums">
                  {photo.index} · {photo.organization}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D6D5CE]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-base font-semibold text-[#F4F3EE]">
              Education & Training
            </h3>
            <ul className="mt-4 space-y-4">
              {EDUCATION_ITEMS.map((edu) => (
                <li key={edu.title}>
                  <div className="text-sm font-medium text-[#F4F3EE]">{edu.title}</div>
                  <div className="mt-0.5 text-xs text-[#9E9EA9] tabular-nums">
                    {edu.institution} · {edu.year}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {EXPERIENCE_TIMELINE.map((item) => {
                const isOpen = expandedRoleId === item.id;
                return (
                  <div key={item.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setExpandedRoleId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left transition-colors hover:text-[#E5A93C]"
                    >
                      <div className="grid flex-1 grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                        <span className="font-mono text-xs text-[#9E9EA9] tabular-nums sm:col-span-4 sm:pt-1">
                          {item.period}
                        </span>
                        <div className="sm:col-span-8">
                          <div className="font-display text-lg font-semibold text-[#F4F3EE]">
                            {item.organization}
                          </div>
                          <div className="mt-0.5 text-sm text-[#9E9EA9]">
                            {item.role} · {item.context}
                          </div>
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-[#9E9EA9] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E5A93C]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-4 sm:grid sm:grid-cols-12 sm:gap-4">
                        <div className="hidden sm:col-span-4 sm:block" />
                        <div className="sm:col-span-8">
                          <p className="text-sm leading-relaxed text-[#D6D5CE]">
                            {item.summary}
                          </p>
                          <ul className="mt-3 space-y-2 text-sm text-[#9E9EA9]">
                            {item.highlights.map((bullet) => (
                              <li key={bullet} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E5A93C]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-4 font-mono text-xs text-[#7E7E8C]">
                            {item.stack.join(' · ')}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Capabilities Matrix */}
        <div className="mt-20 border-t border-white/[0.08] pt-16">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E5A93C]">Capabilities</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F3EE]">
              A practical stack for durable software
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.id}>
                <h4 className="font-display text-base font-semibold text-[#F4F3EE]">
                  {group.title}
                </h4>
                <ul className="mt-3 space-y-1.5 text-sm text-[#9E9EA9]">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* How I Work Principles */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-16 md:grid-cols-3">
          {WORK_PRINCIPLES.map((principle) => (
            <div key={principle.index}>
              <span className="font-mono text-xs text-[#E5A93C] tabular-nums">
                {principle.index}
              </span>
              <h4 className="mt-2 font-display text-lg font-semibold text-[#F4F3EE]">
                {principle.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#9E9EA9]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/[0.08] py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E5A93C]">
              {PROFILE.locationContext}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Let’s build something dependable.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#9E9EA9]">
              Available for remote backend engineering roles, distributed systems architecture, and technical collaborations across Europe, the US, and worldwide.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-base text-[#F4F3EE] transition-colors hover:text-[#E5A93C]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-[#D6D5CE] transition-colors hover:bg-white/[0.06] hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-6 pt-2 text-sm font-medium text-[#D6D5CE]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#E5A93C]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#E5A93C]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
              {submittedData ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#E5A93C]">Inquiry ready</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#F4F3EE]">
                      Message prepared for {PROFILE.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#9E9EA9]">
                      Your message is formatted and ready to open in your mail client or copy directly.
                    </p>
                  </div>

                  <div className="space-y-2 border-y border-white/[0.08] py-4 text-sm">
                    <div className="text-[#9E9EA9]">
                      From: <span className="text-[#F4F3EE]">{submittedData.name} ({submittedData.email})</span>
                    </div>
                    <div className="text-[#9E9EA9]">
                      Subject: <span className="text-[#F4F3EE]">{submittedData.subject}</span>
                    </div>
                    <p className="pt-2 leading-relaxed text-[#D6D5CE]">
                      {submittedData.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(PROFILE.email, submittedData)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E5A93C] px-5 py-2.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2.5 text-sm font-medium text-[#F4F3EE] transition-colors hover:bg-white/[0.06] whitespace-nowrap shrink-0"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
                          <span>Copied inquiry</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm text-[#9E9EA9] transition-colors hover:text-[#F4F3EE]"
                    >
                      Edit message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D6D5CE]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Alex Lindholm"
                        aria-invalid={Boolean(formErrors.name)}
                        className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#686875] transition-colors focus:border-[#E5A93C] focus:outline-none"
                      />
                      {formErrors.name && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#D6D5CE]"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(formErrors.email)}
                        className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#686875] transition-colors focus:border-[#E5A93C] focus:outline-none"
                      />
                      {formErrors.email && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#D6D5CE]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder="Remote backend engineering role"
                      aria-invalid={Boolean(formErrors.subject)}
                      className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#686875] transition-colors focus:border-[#E5A93C] focus:outline-none"
                    />
                    {formErrors.subject && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {formErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D6D5CE]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Share a bit about the team, system challenges, or timeline..."
                      aria-invalid={Boolean(formErrors.message)}
                      className="mt-2 w-full resize-y rounded-lg border border-white/[0.1] bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#686875] transition-colors focus:border-[#E5A93C] focus:outline-none"
                    />
                    {formErrors.message && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#9E9EA9]">
                      Replies typically within 24 hours.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E5A93C] px-5 py-2.5 text-sm font-semibold text-[#0B0B0E] transition-colors duration-150 hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <span>Prepare inquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
