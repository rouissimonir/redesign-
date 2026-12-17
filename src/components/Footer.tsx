import { ArrowUp, Command } from 'lucide-react';
import type { RoutePath } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onOpenPalette: () => void;
}

export function Footer({ onNavigate, onOpenPalette }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#070709]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-display text-sm font-semibold text-[#F4F3EE]">
            {PROFILE.name}
          </span>
          <span className="text-xs text-[#9E9EA9]">
            {PROFILE.role} · {PROFILE.availability} · © 2026
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#9E9EA9]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="/builds"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/builds');
            }}
            className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            Builds
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-[#D6D5CE] transition-colors hover:bg-white/[0.06] hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            <Command className="h-3.5 w-3.5 text-[#9E9EA9]" aria-hidden="true" />
            <span>Quick jump</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-[#D6D5CE] transition-colors hover:bg-white/[0.06] hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
