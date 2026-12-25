import { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

interface ReleaseSetupModalProps {
  open: boolean;
  onClose: () => void;
}

const SAMPLE_SNIPPET = `"apkDownloadUrl": "https://github.com/YOUR_USERNAME/YOUR_REPO/releases/latest/download/QuiZippy.apk"`;

export default function ReleaseSetupModal({ open, onClose }: ReleaseSetupModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040B]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="surface-navy w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="setup-modal-title" className="font-display text-xl font-bold text-[#F4F6FB]">
            Add Your GitHub Release APK Link
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border hairline-gold text-[#9AA8C7] hover:text-[#F4F6FB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#B5C1DB]">
          This button downloads the APK directly from your GitHub Releases. To activate it, open{' '}
          <code className="rounded bg-[#060C1B] px-1.5 py-0.5 font-mono text-xs text-[#F2C85B]">
            public/release.json
          </code>{' '}
          in your repository and enter your live download link and version number.
        </p>

        <div className="mt-4 rounded-xl border hairline-gold bg-[#050A16] p-3.5">
          <div className="flex items-center justify-between gap-2 pb-2 text-xs text-[#8E9DC0]">
            <span className="font-mono">public/release.json</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-[#F2C85B] hover:text-[#F9DFA0] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#E2E8F0]">
            {SAMPLE_SNIPPET}
          </pre>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-gold h-10 rounded-lg px-5 text-sm font-semibold cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
