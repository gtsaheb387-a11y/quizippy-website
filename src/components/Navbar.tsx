import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { APP_LOGO_URL } from '../data/defaultRelease';
import type { PageId } from '../types/release';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onDownload: (url?: string) => void;
  downloadUrl: string;
  appName: string;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'history', label: 'Updates' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate, onDownload, downloadUrl, appName }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b hairline-gold bg-[#050914]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean brand wordmark with emblem */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-xl font-bold tracking-tight text-[#F4F6FB] transition-opacity hover:opacity-90"
        >
          <img
            src={APP_LOGO_URL}
            alt={appName}
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-lg object-cover ring-1 ring-[#E5B84B]/30"
          />
          <span className="font-display">{appName}</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#F2C85B]'
                    : 'text-[#B5C1DB] hover:text-[#F4F6FB]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#E5B84B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA (+ mobile menu trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!downloadUrl || downloadUrl.includes('YOUR_GITHUB_USERNAME')) {
                e.preventDefault();
                onDownload();
              }
            }}
            className="btn-gold inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Download APK</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border hairline-gold bg-[#0C162E] text-[#F4F6FB] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t hairline-gold bg-[#070E1F] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111F40] text-[#F2C85B]'
                      : 'text-[#C8D2E8] hover:bg-[#0D1730] hover:text-[#F4F6FB]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
