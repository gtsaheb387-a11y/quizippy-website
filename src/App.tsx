/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import HistoryView from './components/HistoryView';
import HomeView from './components/HomeView';
import Navbar from './components/Navbar';
import PrivacyView from './components/PrivacyView';
import ReleaseSetupModal from './components/ReleaseSetupModal';
import { isPlaceholderUrl, useReleaseConfig } from './data/defaultRelease';
import type { PageId } from './types/release';

function parseHashPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'history' || hash === 'privacy' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const config = useReleaseConfig();
  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());
  const [setupModalOpen, setSetupModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownload = (customUrl?: string) => {
    const targetUrl = customUrl || config.latestRelease.apkDownloadUrl;
    if (isPlaceholderUrl(targetUrl)) {
      setSetupModalOpen(true);
      return;
    }

    const link = document.createElement('a');
    link.href = targetUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('download', '');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#050914] text-[#F4F6FB]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onDownload={handleDownload}
        downloadUrl={config.latestRelease.apkDownloadUrl}
        appName={config.appName}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            config={config}
            onDownload={handleDownload}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'history' && (
          <HistoryView
            config={config}
            onDownload={handleDownload}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'privacy' && (
          <PrivacyView config={config} onNavigate={handleNavigate} />
        )}
        {activePage === 'contact' && (
          <ContactView config={config} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer config={config} onNavigate={handleNavigate} />

      <ReleaseSetupModal
        open={setupModalOpen}
        onClose={() => setSetupModalOpen(false)}
      />
    </div>
  );
}
