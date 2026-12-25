export type PageId = 'home' | 'history' | 'privacy' | 'contact';

export type ChangeType = 'new' | 'improved' | 'fixed';

export interface ChangeEntry {
  type: ChangeType;
  text: string;
}

export interface ReleaseHistoryItem {
  version: string;
  releaseDate: string;
  apkSize: string;
  downloadUrl: string;
  isLatest?: boolean;
  summary: string;
  changes: ChangeEntry[];
}

export interface ScreenshotItem {
  id: 'home' | 'quiz' | 'leaderboard' | 'rewards' | string;
  title: string;
  caption: string;
  imageUrl?: string;
}

export interface ReleaseConfig {
  appName: string;
  packageName: string;
  tagline: string;
  latestRelease: {
    version: string;
    versionCode: number;
    releaseDate: string;
    apkSize: string;
    minAndroid: string;
    apkDownloadUrl: string;
    releasePageUrl: string;
    sha256?: string;
  };
  links: {
    githubReleasesUrl: string;
    githubRepoUrl: string;
    contactEmail?: string;
    privacyLastUpdated: string;
  };
  screenshots: ScreenshotItem[];
  history: ReleaseHistoryItem[];
}
