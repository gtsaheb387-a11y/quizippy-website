import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import heroBanner from '../assets/images/quizippy_hero_banner_1797864699175.jpg';
import {
  APP_LOGO_URL,
  APP_MASCOT_URL,
  formatApkSize,
  isPlaceholderUrl,
} from '../data/defaultRelease';
import type { PageId, ReleaseConfig, ScreenshotItem } from '../types/release';
import { PhoneFrame } from './ScreenPreviews';

interface HomeViewProps {
  config: ReleaseConfig;
  onDownload: (url?: string) => void;
  onNavigate: (page: PageId) => void;
}

const INSTALL_STEPS = [
  {
    step: '1',
    title: 'Download the APK file',
    detail: 'Tap the Download APK button above to get the latest official release.',
  },
  {
    step: '2',
    title: 'Allow unknown sources',
    detail: 'On first install, enable install permission for your browser in Android settings.',
  },
  {
    step: '3',
    title: 'Install and start playing',
    detail: 'Open the downloaded file, tap Install, and jump straight into QuiZippy.',
  },
];

export default function HomeView({ config, onDownload, onNavigate }: HomeViewProps) {
  const [selectedScreen, setSelectedScreen] = useState<ScreenshotItem | null>(null);
  const [copiedSha, setCopiedSha] = useState(false);

  const { latestRelease, screenshots, history, appName, tagline, links } = config;
  const hasRealReleasePage = !isPlaceholderUrl(latestRelease.releasePageUrl);

  const handleCopySha = async () => {
    if (!latestRelease.sha256) return;
    try {
      await navigator.clipboard.writeText(latestRelease.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b hairline-gold">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={heroBanner}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050914] via-[#050914]/90 to-[#050914]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/55" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <img
                  src={APP_LOGO_URL}
                  alt={`${appName} logo`}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-2xl object-cover shadow-[0_14px_34px_-12px_rgba(229,184,75,0.5)] ring-1 ring-[#E5B84B]/40 sm:h-20 sm:w-20"
                />
                <div>
                  <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-tight text-[#F4F6FB]">
                    {appName}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-[#F2C85B]">
                    Official Android Quiz Gaming App
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#C8D2E8] sm:text-lg">
                {tagline}
              </p>

              {/* Single Dominant Primary CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={latestRelease.apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isPlaceholderUrl(latestRelease.apkDownloadUrl)) {
                      e.preventDefault();
                      onDownload();
                    }
                  }}
                  className="btn-gold inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl px-8 py-4 text-lg font-bold whitespace-nowrap cursor-pointer sm:w-auto"
                >
                  <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Download APK</span>
                  <span className="font-mono text-sm font-semibold tabular-nums opacity-85">
                    v{latestRelease.version}
                  </span>
                </a>

                <a
                  href={links.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isPlaceholderUrl(links.githubReleasesUrl)) {
                      e.preventDefault();
                      onNavigate('history');
                    }
                  }}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border hairline-gold bg-[#0B152C]/75 px-5 text-sm font-semibold text-[#E2E8F0] transition-colors hover:border-[#E5B84B]/45 hover:text-[#F2C85B] whitespace-nowrap cursor-pointer"
                >
                  <span>Update History</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Clean unboxed metadata (Zero-Pill discipline) */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#9AA8C7]">
                <span>
                  Current version{' '}
                  <strong className="font-mono font-medium tabular-nums text-[#F4F6FB]">
                    v{latestRelease.version}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-[#E5B84B]/50">
                  ·
                </span>
                <span>Updated: {latestRelease.releaseDate}</span>
                <span aria-hidden="true" className="text-[#E5B84B]/50">
                  ·
                </span>
                <span className="tabular-nums">{formatApkSize(latestRelease.apkSize)}</span>
                <span aria-hidden="true" className="text-[#E5B84B]/50">
                  ·
                </span>
                <span>{latestRelease.minAndroid}</span>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <img
                src={APP_MASCOT_URL}
                alt={`${appName} mascot`}
                referrerPolicy="no-referrer"
                className="h-auto w-60 max-w-full select-none object-contain mix-blend-lighten sm:w-72 lg:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Showcase */}
      <section id="screenshots" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#F2C85B]">Inside the App</p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#F4F6FB] sm:text-3xl">
            Screenshots
          </h2>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 md:grid-cols-3 lg:grid-cols-5">
          {screenshots.map((screen) => (
            <button
              key={screen.id}
              type="button"
              aria-label={screen.title}
              onClick={() => setSelectedScreen(screen)}
              className="group flex w-[72vw] max-w-[240px] shrink-0 snap-center flex-col transition-transform duration-200 hover:-translate-y-1 sm:w-auto sm:max-w-none cursor-pointer"
            >
              <PhoneFrame item={screen} size="md" />
            </button>
          ))}
        </div>
      </section>

      {/* Why Play QuiZippy + Install Guide (Asymmetric 2-column layout) */}
      <section className="border-t hairline-gold bg-[#070E1F]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Why Play QuiZippy Description */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#F2C85B]">Why Play QuiZippy</p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#F4F6FB] sm:text-3xl">
                Smooth Gaming, Clean Experience
              </h2>

              <div className="mt-6 border-t hairline-gold pt-6">
                <p className="max-w-2xl text-base leading-[1.9] text-[#C8D2E8] sm:text-lg">
                  QuiZippy is an exciting quiz app featuring fun quiz games, a spin wheel to win coins, fresh daily riddles to read and solve, and the chance to earn consistent rewards by maintaining your Daily Streak. Test your knowledge and intelligence, learn something new every day, and collect coins. 🏆
                </p>
              </div>
            </div>

            {/* Right: 3-Step APK Install Guide */}
            <div className="lg:col-span-5">
              <div className="surface-navy rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#F2C85B]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#F4F6FB]">
                      APK Install Guide
                    </h2>
                    <p className="text-xs text-[#9AA8C7]">In just 3 simple steps</p>
                  </div>
                </div>

                <ol className="mt-6 space-y-5">
                  {INSTALL_STEPS.map((item) => (
                    <li key={item.step} className="flex gap-3.5">
                      <span className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5B84B]/40 bg-[#070E1F] text-sm font-bold text-[#F2C85B]">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#F4F6FB]">{item.title}</h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#9AA8C7]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 border-t hairline-gold pt-5">
                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9AA8C7]">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C85B]"
                      aria-hidden="true"
                    />
                    <span>
                      Always download the QuiZippy APK directly from this official website and its GitHub Releases links.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Release Summary Strip */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="surface-navy rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#9AA8C7]">
                <span className="font-semibold text-[#F2C85B]">Latest Release</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#F4F6FB]">
                  v{latestRelease.version}
                </span>
                <span aria-hidden="true">·</span>
                <span>{latestRelease.releaseDate}</span>
                {history.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {history.length} {history.length === 1 ? 'release' : 'releases'} published
                    </span>
                  </>
                )}
              </div>

              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F4F6FB] sm:text-3xl">
                The latest version of {appName} is ready
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B5C1DB]">
                {history[0]?.summary ||
                  'View details of the latest version and all previous updates on the Update History page.'}
              </p>

              {latestRelease.sha256 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#9AA8C7]">
                  <span>SHA-256:</span>
                  <code className="break-all font-mono text-[11px] text-[#CBD5E1]">
                    {latestRelease.sha256}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopySha}
                    className="inline-flex items-center gap-1 text-[#F2C85B] hover:text-[#F9DFA0] cursor-pointer"
                  >
                    {copiedSha ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedSha ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <a
                href={latestRelease.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (isPlaceholderUrl(latestRelease.apkDownloadUrl)) {
                    e.preventDefault();
                    onDownload();
                  }
                }}
                className="btn-gold inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 text-base font-bold whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download APK</span>
              </a>

              <div className="flex items-center justify-center gap-4 text-sm">
                <a
                  href={links.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isPlaceholderUrl(links.githubReleasesUrl)) {
                      e.preventDefault();
                      onNavigate('history');
                    }
                  }}
                  className="font-medium text-[#F2C85B] transition-colors hover:text-[#F9DFA0] whitespace-nowrap cursor-pointer"
                >
                  View Previous Updates
                </a>
                {hasRealReleasePage && (
                  <a
                    href={links.githubReleasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#9AA8C7] hover:text-[#F4F6FB] whitespace-nowrap"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Screenshot Lightbox */}
      {selectedScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedScreen.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02040B]/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedScreen(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setSelectedScreen(null)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border hairline-gold bg-[#0C162E] text-[#F4F6FB] hover:text-[#F2C85B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <PhoneFrame item={selectedScreen} size="lg" />
          </div>
        </div>
      )}
    </div>
  );
}
