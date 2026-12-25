import { useEffect, useState } from 'react';
import type { ReleaseConfig } from '../types/release';

export const APP_LOGO_URL = './assets/aistudio/20261018_124052_0e93e863.png';
export const APP_MASCOT_URL =
  './assets/aistudio/file_000000004c2882088ccc3903d0d4cbc5_2fd8509c.png';

export const DEFAULT_RELEASE_CONFIG: ReleaseConfig = {
  appName: 'QuiZippy',
  packageName: 'com.quizippy.app',
  tagline: 'Fast-paced quizzes, fresh daily challenges, and the joy of building your Daily Streak.',
  latestRelease: {
    version: '1.0.0',
    versionCode: 1,
    releaseDate: 'December 20, 2026',
    apkSize: 'Add your APK file size',
    minAndroid: 'Android 8.0+',
    apkDownloadUrl:
      'https://github.com/gtsaheb387-a11y/QuiZippy/releases/latest/download/app-release.1.apk',
    releasePageUrl:
      'https://github.com/gtsaheb387-a11y/QuiZippy/releases/latest',
    sha256: '',
  },
  links: {
    githubReleasesUrl:
      'https://github.com/gtsaheb387-a11y/QuiZippy/releases',
    githubRepoUrl: 'https://github.com/gtsaheb387-a11y/QuiZippy',
    contactEmail: '',
    privacyLastUpdated: 'December 20, 2026',
  },
  screenshots: [
    {
      id: 'home',
      title: 'QuiZippy screenshot 1',
      caption: '',
      imageUrl: './assets/aistudio/Screenshot_20261224_200244_906c9595.jpg',
    },
    {
      id: 'quiz',
      title: 'QuiZippy screenshot 2',
      caption: '',
      imageUrl: './assets/aistudio/Screenshot_20261224_201025_513b9223.jpg',
    },
    {
      id: 'result',
      title: 'QuiZippy screenshot 3',
      caption: '',
      imageUrl: './assets/aistudio/Screenshot_20261224_200615_70cd255f.jpg',
    },
    {
      id: 'streak',
      title: 'QuiZippy screenshot 4',
      caption: '',
      imageUrl: './assets/aistudio/Screenshot_20261224_200636_66d26e79.jpg',
    },
    {
      id: 'profile',
      title: 'QuiZippy screenshot 5',
      caption: '',
      imageUrl: './assets/aistudio/file_00000000974492a7bda9a5b96793e42a_b61675a0.png',
    },
  ],
  history: [
    {
      version: '1.0.0',
      releaseDate: 'December 20, 2026',
      apkSize: '—',
      downloadUrl:
        'https://github.com/gtsaheb387-a11y/QuiZippy/releases/latest/download/app-release.1.apk',
      isLatest: true,
      summary: 'Official first public release of QuiZippy.',
      changes: [
        { type: 'new', text: 'Direct and secure APK download via GitHub Releases.' },
        { type: 'improved', text: 'Fast loading and mobile-friendly interface for Android devices.' },
        { type: 'improved', text: 'Smoother quiz performance and scoring experience.' },
      ],
    },
  ],
};

export function isPlaceholderUrl(url: string): boolean {
  return !url || url.includes('YOUR_GITHUB_USERNAME') || url.includes('YOUR_REPO_NAME');
}

export function formatApkSize(size: string): string {
  if (!size || size.includes('Add your APK') || size.includes('আপনার APK') || size === '—') {
    return 'APK (GitHub Release)';
  }
  return size;
}

export function useReleaseConfig(): ReleaseConfig {
  const [config, setConfig] = useState<ReleaseConfig>(DEFAULT_RELEASE_CONFIG);

  useEffect(() => {
    let active = true;

    fetch('./release.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load release.json');
        return res.json();
      })
      .then((data: Partial<ReleaseConfig>) => {
        if (!active || !data || !data.latestRelease) return;
        setConfig({
          ...DEFAULT_RELEASE_CONFIG,
          ...data,
          latestRelease: {
            ...DEFAULT_RELEASE_CONFIG.latestRelease,
            ...data.latestRelease,
          },
          links: {
            ...DEFAULT_RELEASE_CONFIG.links,
            ...data.links,
          },
          screenshots:
            Array.isArray(data.screenshots) && data.screenshots.length > 0
              ? data.screenshots
              : DEFAULT_RELEASE_CONFIG.screenshots,
          history:
            Array.isArray(data.history) && data.history.length > 0
              ? data.history
              : DEFAULT_RELEASE_CONFIG.history,
        });
      })
      .catch(() => {
        // Fallback silently to default config when release.json is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  return config;
}
