import { ArrowLeft, CheckCircle2, Download, ExternalLink, Sparkles, Wrench } from 'lucide-react';
import { formatApkSize, isPlaceholderUrl } from '../data/defaultRelease';
import type { ChangeType, PageId, ReleaseConfig } from '../types/release';

interface HistoryViewProps {
  config: ReleaseConfig;
  onDownload: (url?: string) => void;
  onNavigate: (page: PageId) => void;
}

const CHANGE_META: Record<ChangeType, { label: string; icon: typeof Sparkles; color: string }> = {
  new: { label: 'New', icon: Sparkles, color: 'text-[#F2C85B]' },
  improved: { label: 'Improved', icon: CheckCircle2, color: 'text-[#93C5FD]' },
  fixed: { label: 'Fixed', icon: Wrench, color: 'text-[#86EFAC]' },
};

export default function HistoryView({ config, onDownload, onNavigate }: HistoryViewProps) {
  const { history, latestRelease, links, appName } = config;
  const hasRealReleasesUrl = !isPlaceholderUrl(links.githubReleasesUrl);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm text-[#9AA8C7] transition-colors hover:text-[#F2C85B] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <div className="mt-6 flex flex-col gap-4 border-b hairline-gold pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#F2C85B]">Versions & Release Notes</p>
          <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl">
            Update History
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#9AA8C7]">
            Full changelog for the current and previous versions of the {appName} Android app.
          </p>
        </div>

        {hasRealReleasesUrl && (
          <a
            href={links.githubReleasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2C85B] hover:text-[#F9DFA0] whitespace-nowrap shrink-0"
          >
            <span>All GitHub Releases</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Chronological Release Timeline */}
      <div className="mt-8 space-y-6">
        {history.map((release, idx) => {
          const isCurrent = release.isLatest || idx === 0;
          const displaySize =
            release.apkSize && release.apkSize !== '—'
              ? release.apkSize
              : isCurrent
                ? formatApkSize(latestRelease.apkSize)
                : 'APK';

          return (
            <article
              key={`${release.version}-${idx}`}
              className={`rounded-2xl p-6 sm:p-7 ${
                isCurrent
                  ? 'surface-navy border-[#E5B84B]/35'
                  : 'border hairline-gold bg-[#081022]'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#9AA8C7]">
                    <h2 className="font-display text-2xl font-bold tabular-nums text-[#F4F6FB]">
                      v{release.version}
                    </h2>
                    {isCurrent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#F2C85B]">Latest Version</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{release.releaseDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{displaySize}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8D2E8]">
                    {release.summary}
                  </p>
                </div>

                <a
                  href={release.downloadUrl || latestRelease.apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    const url = release.downloadUrl || latestRelease.apkDownloadUrl;
                    if (isPlaceholderUrl(url)) {
                      e.preventDefault();
                      onDownload(url);
                    }
                  }}
                  className={
                    isCurrent
                      ? 'btn-gold inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer'
                      : 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border hairline-gold bg-[#0E1A36] px-4 text-sm font-semibold text-[#E2E8F0] transition-colors hover:border-[#E5B84B]/45 hover:text-[#F2C85B] whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isCurrent ? 'Download APK' : 'This Version'}</span>
                </a>
              </div>

              {release.changes && release.changes.length > 0 && (
                <ul className="mt-5 space-y-2.5 border-t hairline-gold pt-5">
                  {release.changes.map((change, cIdx) => {
                    const meta = CHANGE_META[change.type] || CHANGE_META.improved;
                    const Icon = meta.icon;
                    return (
                      <li key={cIdx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Icon
                          className={`mt-1 h-4 w-4 shrink-0 ${meta.color}`}
                          aria-hidden="true"
                        />
                        <span className="text-[#CBD5E1]">
                          <strong className={`mr-1.5 font-semibold ${meta.color}`}>
                            {meta.label}:
                          </strong>
                          {change.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          );
        })}
      </div>

      {/* Concise note explaining how new releases appear */}
      <div className="mt-10 rounded-xl border hairline-gold bg-[#070E1F] p-5 text-sm leading-relaxed text-[#9AA8C7]">
        Whenever a new update is released, its version number, release date, changelog notes, and direct GitHub Releases APK download link are published on this page.
      </div>
    </div>
  );
}
