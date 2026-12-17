import { useEffect } from 'react';
import { ArrowUpRight, Bookmark, X } from 'lucide-react';
import type { InspectorItem } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface InspectorModalProps {
  item: InspectorItem | null;
  isSaved: boolean;
  onToggleSave?: (id: string) => void;
  onClose: () => void;
}

export function InspectorModal({
  item,
  isSaved,
  onToggleSave,
  onClose,
}: InspectorModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="animate-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspector-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#101014] shadow-2xl"
      >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#101014]/95 px-6 py-4 backdrop-blur-md">
              <span className="text-xs font-medium text-[#9E9EA9]">
                {item.kicker}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-[#D6D5CE] transition-colors duration-150 hover:bg-white/[0.08] hover:text-[#F4F3EE]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {item.image && (
              <div className="aspect-[16/9] w-full border-b border-white/[0.08]">
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt || item.title}
                  fallbackTitle={item.title}
                  className="h-full w-full"
                  fit={item.imageFit}
                  scrim={item.imageFit !== 'icon'}
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <h2
                id="inspector-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#F4F3EE] sm:text-3xl"
              >
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-[#9E9EA9]">{item.subtitle}</p>

              {item.meta.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9E9EA9] tabular-nums">
                  {item.meta.map((entry, idx) => (
                    <span key={entry} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{entry}</span>
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-6 text-[15px] leading-relaxed text-[#D6D5CE]">
                {item.summary}
              </p>

              <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-6">
                {item.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display text-base font-semibold text-[#F4F3EE]">
                      {section.heading}
                    </h3>
                    {section.body && (
                      <p className="mt-2 text-sm leading-relaxed text-[#B5B5C0]">
                        {section.body}
                      </p>
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#B5B5C0]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E5A93C]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {item.stack.length > 0 && (
                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <div className="text-xs font-medium text-[#9E9EA9]">
                    Stack & Technologies
                  </div>
                  <p className="mt-2 text-sm text-[#D6D5CE]">
                    {item.stack.join(' · ')}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {item.appStoreUrl && (
                    <a
                      href={item.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0B0B0E] transition-colors duration-150 hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
                    >
                      <span>View on App Store</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        item.appStoreUrl
                          ? 'border border-white/[0.12] font-medium text-[#F4F3EE] hover:bg-white/[0.06]'
                          : 'bg-[#E5A93C] font-semibold text-[#0B0B0E] hover:bg-[#F2BE5A]'
                      }`}
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {item.homepageUrl && (
                    <a
                      href={item.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-[#F4F3EE] transition-colors duration-150 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
                    >
                      <span>Live link</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {item.saveableId && onToggleSave && (
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.saveableId!)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSaved
                        ? 'border-[#E5A93C]/50 bg-[#E5A93C]/12 text-[#F2BE5A]'
                        : 'border-white/[0.12] text-[#D6D5CE] hover:bg-white/[0.06] hover:text-[#F4F3EE]'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isSaved ? 'Saved to shortlist' : 'Save to shortlist'}</span>
                  </button>
                )}
              </div>
            </div>
      </div>
    </div>
  );
}
