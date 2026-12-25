import { type FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-react';
import { isPlaceholderUrl } from '../data/defaultRelease';
import type { PageId, ReleaseConfig } from '../types/release';

interface ContactViewProps {
  config: ReleaseConfig;
  onNavigate: (page: PageId) => void;
}

const FAQS = [
  {
    q: 'Is the QuiZippy APK completely free to download?',
    a: 'Yes, you can download the latest official APK directly from GitHub Releases through this website at no cost.',
  },
  {
    q: 'How will I know when a new update is available?',
    a: 'The latest version number and release date are always displayed on the Home and Update History pages. Installing the new APK updates your existing app seamlessly.',
  },
  {
    q: 'What should I do if I have trouble installing the app?',
    a: 'Make sure your device runs Android 8.0 or higher and that “Install unknown apps” permission is enabled for your browser before installing.',
  },
];

export default function ContactView({ config, onNavigate }: ContactViewProps) {
  const { appName, links } = config;
  const hasRealRepo = !isPlaceholderUrl(links.githubReleasesUrl);
  const contactEmail = (links.contactEmail ?? '').trim();
  const hasEmail = contactEmail.length > 0;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasEmail) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`${appName} Contact — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMsg}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm text-[#9AA8C7] transition-colors hover:text-[#F2C85B] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <header className="mt-6 border-b hairline-gold pb-8">
        <p className="text-sm font-medium text-[#F2C85B]">Support & Feedback</p>
        <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl">
          Contact
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9AA8C7]">
          Find answers to common questions and support information for {appName}.
        </p>
      </header>

      <div className={`mt-10 grid gap-10 ${hasEmail ? 'lg:grid-cols-12' : 'max-w-3xl'}`}>
        {/* Left: Optional Direct Contact Info + FAQ */}
        <div className={`space-y-8 ${hasEmail ? 'lg:col-span-5' : ''}`}>
          {(hasEmail || hasRealRepo) && (
            <div className="surface-navy rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#F4F6FB]">
                Direct Contact
              </h2>

              {hasEmail && (
                <>
                  <p className="mt-1.5 text-sm text-[#9AA8C7]">
                    We usually respond to emails within 24–48 hours.
                  </p>

                  <div className="mt-5 rounded-xl border hairline-gold bg-[#060C1B] p-4">
                    <div className="flex items-center gap-2 text-xs text-[#9AA8C7]">
                      <Mail className="h-3.5 w-3.5 text-[#F2C85B]" aria-hidden="true" />
                      <span>Official Email</span>
                    </div>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="mt-1.5 block break-all font-mono text-sm font-medium text-[#F4F6FB] hover:text-[#F2C85B]"
                    >
                      {contactEmail}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2C85B] hover:text-[#F9DFA0] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedEmail ? 'Email copied' : 'Copy email'}</span>
                    </button>
                  </div>
                </>
              )}

              {hasRealRepo && (
                <a
                  href={links.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${hasEmail ? 'mt-4' : 'mt-3'} inline-flex items-center gap-1.5 text-sm font-medium text-[#B5C1DB] hover:text-[#F2C85B]`}
                >
                  <span>View GitHub Releases</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* FAQ Accordion */}
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4F6FB]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-[#E5B84B]/15 border-y hairline-gold">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#F4F6FB] hover:text-[#F2C85B] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#F2C85B] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-[#9AA8C7]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {!hasEmail && (
            <div className="rounded-xl border hairline-gold bg-[#070E1F] p-5 text-sm leading-relaxed text-[#9AA8C7]">
              No public contact email is currently listed. To add one optionally anytime, enter it under{' '}
              <code className="rounded bg-[#050914] px-1.5 py-0.5 font-mono text-xs text-[#F2C85B]">
                links.contactEmail
              </code>{' '}
              in{' '}
              <code className="rounded bg-[#050914] px-1.5 py-0.5 font-mono text-xs text-[#F2C85B]">
                public/release.json
              </code>
              —or leave it empty to keep it hidden.
            </div>
          )}
        </div>

        {/* Right: Validated Mailto Inquiry Form (only rendered when contactEmail is set) */}
        {hasEmail && (
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="surface-navy rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#F4F6FB]">
                Send a Message
              </h2>
              <p className="mt-1 text-sm text-[#9AA8C7]">
                Submitting this form opens your email app with a pre-filled message — no paid server required.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#E2E8F0]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Alex Rahman"
                    className="mt-1.5 h-11 w-full rounded-xl border hairline-gold bg-[#060C1B] px-3.5 text-sm text-[#F4F6FB] placeholder:text-[#667596] focus:border-[#F2C85B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#E2E8F0]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="mt-1.5 h-11 w-full rounded-xl border hairline-gold bg-[#060C1B] px-3.5 text-sm text-[#F4F6FB] placeholder:text-[#667596] focus:border-[#F2C85B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#E2E8F0]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or feedback here..."
                    className="mt-1.5 w-full rounded-xl border hairline-gold bg-[#060C1B] p-3.5 text-sm text-[#F4F6FB] placeholder:text-[#667596] focus:border-[#F2C85B] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-rose-400">
                    {error}
                  </p>
                )}

                {sent && !error && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Your email app has opened. You can also write directly to{' '}
                      <a href={`mailto:${contactEmail}`} className="underline">
                        {contactEmail}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-gold inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-base font-bold cursor-pointer sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
