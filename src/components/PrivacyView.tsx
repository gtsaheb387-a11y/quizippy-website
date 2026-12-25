import { ArrowLeft, Mail } from 'lucide-react';
import type { PageId, ReleaseConfig } from '../types/release';

interface PrivacyViewProps {
  config: ReleaseConfig;
  onNavigate: (page: PageId) => void;
}

export default function PrivacyView({ config, onNavigate }: PrivacyViewProps) {
  const { appName, links } = config;

  const sections = [
    {
      title: '1. Information We Collect',
      body: `When using the ${appName} app, basic information such as account identifiers (e.g., username or email, if you sign in), quiz scores, achievements, and Daily Streak progress may be stored. This website itself is completely static and does not collect personal information, cookies, or payment details from visitors.`,
    },
    {
      title: '2. How We Use Information',
      body: `Collected information is used strictly to operate core app features, save your quiz scores and Daily Streak progress, improve app performance, and resolve technical issues. We never sell your personal information to third parties.`,
    },
    {
      title: '3. Third-Party Services & APK Downloads',
      body: `The ${appName} app may rely on existing cloud services (such as Firebase) for authentication or data storage. APK files distributed on this website are served directly through GitHub Releases, and this website does not use paid tracking or advertising networks.`,
    },
    {
      title: '4. Data Security & Storage',
      body: `We follow standard security practices to help protect user information. However, no method of storage or transmission over the internet is completely risk-free. Please always download ${appName} strictly from this official website and its GitHub Releases links.`,
    },
    {
      title: "5. Children's Privacy",
      body: `${appName} does not knowingly collect personally identifiable information from children under the age of 13. If a parent or guardian believes their child has provided personal information, please contact us by email so we can take appropriate action.`,
    },
    {
      title: '6. Data Deletion Requests',
      body: `You may request deletion of your account or stored data at any time by contacting our official email address. We will review and handle your request within a reasonable timeframe.`,
    },
    {
      title: '7. Changes to This Policy',
      body: `We may update this Privacy Policy from time to time as needed. Any changes will be posted on this page along with an updated “Last updated” date below.`,
    },
  ];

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

      <header className="mt-6 border-b hairline-gold pb-8">
        <p className="text-sm font-medium text-[#F2C85B]">Privacy & Security</p>
        <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#9AA8C7]">
          Applies to: <span className="text-[#F4F6FB]">{appName}</span>
          <span aria-hidden="true"> · </span>
          Last updated: <span className="text-[#F4F6FB]">{links.privacyLastUpdated}</span>
        </p>
      </header>

      <div className="mt-8 space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="border-b hairline-gold pb-7 last:border-b-0">
            <h2 className="font-display text-xl font-bold text-[#F4F6FB]">
              {section.title}
            </h2>
            <p className="mt-2.5 max-w-prose text-[15px] leading-[1.8] text-[#B5C1DB]">
              {section.body}
            </p>
          </section>
        ))}

        <section className="surface-navy rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-[#F4F6FB]">
            Privacy Contact
          </h2>
          {links.contactEmail?.trim() ? (
            <>
              <p className="mt-2 text-sm leading-relaxed text-[#B5C1DB]">
                If you have any questions about this Privacy Policy or your data, contact us directly by email:
              </p>
              <a
                href={`mailto:${links.contactEmail.trim()}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F2C85B] hover:text-[#F9DFA0]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{links.contactEmail.trim()}</span>
              </a>
            </>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[#B5C1DB]">
              If you have any questions about this Privacy Policy or your data, please visit our{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="font-semibold text-[#F2C85B] hover:text-[#F9DFA0] underline underline-offset-4 cursor-pointer"
              >
                Contact page
              </button>{' '}
              for support options.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
