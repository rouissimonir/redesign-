import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../types/portfolio';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; path: RoutePath; hash?: string }> = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Builds', path: '/builds' },
  { label: 'Experience', path: '/', hash: '#experience' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: RoutePath,
    hash?: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-semibold tracking-tight text-[#F4F3EE] transition-colors duration-150 hover:text-[#E5A93C] whitespace-nowrap shrink-0"
        >
          Monir Rouissi
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !item.hash && currentRoute === item.path;
            const href = item.hash ? `${item.path}${item.hash}` : item.path;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F4F3EE]'
                    : 'text-[#9E9EA9] hover:text-[#F4F3EE]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#E5A93C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu trigger */}
        <div className="flex items-center shrink-0">
          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, '/', '#contact')}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0B0B0E] transition-colors duration-150 hover:bg-[#F2BE5A] whitespace-nowrap shrink-0"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.1] text-[#F4F3EE] transition-colors duration-150 hover:bg-white/[0.06] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0B0B0F] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.hash && currentRoute === item.path;
              const href = item.hash ? `${item.path}${item.hash}` : item.path;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] text-[#E5A93C]'
                      : 'text-[#D6D5CE] hover:bg-white/[0.04] hover:text-[#F4F3EE]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/', '#contact')}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#E5A93C] px-4 py-2.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#F2BE5A]"
            >
              Get in touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
