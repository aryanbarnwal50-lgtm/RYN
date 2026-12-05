import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppRoute =
  | '/'
  | '/services'
  | '/work'
  | '/about'
  | '/insights'
  | '/pricing'
  | '/contact';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
}

const NAV_LINKS: { label: string; path: AppRoute }[] = [
  { label: 'Services', path: '/services' },
  { label: 'Case Studies', path: '/work' },
  { label: 'About Us', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Pricing', path: '/pricing' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFB]/95 backdrop-blur-sm border-b border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-bold tracking-tight text-[#0B0D12] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] rounded-sm"
        >
          RYN Marketing
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] rounded-sm ${
                  isActive
                    ? 'text-[#0B0D12] font-semibold underline underline-offset-8 decoration-2 decoration-[#1E40AF]'
                    : 'hover:text-[#0B0D12] hover:underline underline-offset-8 decoration-[#CBD5E1]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E2E5EB] bg-white text-[#0B0D12] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E5EB] bg-white px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-current={currentPath === '/' ? 'page' : undefined}
              className={`py-2.5 text-base font-medium transition-colors ${
                currentPath === '/' ? 'text-[#1E40AF] font-semibold' : 'text-[#0B0D12]'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#1E40AF] font-semibold'
                      : 'text-[#0B0D12] hover:text-[#1E40AF]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-2 w-full text-center py-3 px-5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
