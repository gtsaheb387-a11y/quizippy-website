import { APP_LOGO_URL } from '../data/defaultRelease';
import type { PageId, ReleaseConfig } from '../types/release';

interface FooterProps {
  config: ReleaseConfig;
  onNavigate: (page: PageId) => void;
}

export default function Footer({ config, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'history', label: 'Update History' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t hairline-gold bg-[#040812]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-bold text-[#F4F6FB]"
            >
              <img
                src={APP_LOGO_URL}
                alt={config.appName}
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-lg object-cover ring-1 ring-[#E5B84B]/30"
              />
              <span className="font-display">{config.appName}</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA8C7]">
              {config.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6 text-sm">
            <div>
              <p className="font-display text-xs font-semibold text-[#F2C85B]">Pages</p>
              <ul className="mt-3 flex flex-col gap-2">
                {navLinks.map((item) => (
                  <li key={item.id}>
                    {item.id === 'history' && config.links.githubReleasesUrl ? (
                      <a
                        href={config.links.githubReleasesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9AA8C7] transition-colors hover:text-[#F4F6FB]"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.id);
                        }}
                        className="text-[#9AA8C7] transition-colors hover:text-[#F4F6FB]"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t hairline-gold pt-6 text-xs text-[#7E8EAE] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {config.appName}. All rights reserved.</p>
          <p>
            Version <span className="font-mono tabular-nums text-[#B5C1DB]">v{config.latestRelease.version}</span>
            <span aria-hidden="true"> · </span>
            <span>Hosted via GitHub Pages & Releases</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
