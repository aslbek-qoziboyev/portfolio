import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  Youtube,
} from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Lang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(message)}`;

  const channels = [
    {
      label: 'Telegram',
      value: PROFILE.links.telegramHandle,
      href: PROFILE.links.telegram,
      icon: Send,
    },
    {
      label: 'GitHub',
      value: PROFILE.handle,
      href: PROFILE.links.github,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: 'in/aslbekqoziboyev',
      href: PROFILE.links.linkedin,
      icon: Linkedin,
    },
    {
      label: 'YouTube',
      value: PROFILE.links.youtubeHandle,
      href: PROFILE.links.youtube,
      icon: Youtube,
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <span
                className="inline-block font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                {UI_COPY.contact.sectionLabel[lang]}
              </span>
              <h2
                className="text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {UI_COPY.contact.title[lang]}
              </h2>
              <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                {UI_COPY.contact.subtitle[lang]}
              </p>
            </div>

            {/* Email Highlight Card */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{UI_COPY.contact.copiedEmail[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.copyEmail[lang]}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border p-3.5 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                      <div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {channel.label}
                        </div>
                        <div
                          className="font-mono text-xs font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {channel.value}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 opacity-50" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Mailto Composer */}
          <div className="lg:col-span-6">
            <div
              className="rounded-2xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3
                className="text-lg font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {UI_COPY.contact.composerTitle[lang]}
              </h3>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                {UI_COPY.contact.composerHint[lang]}
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {UI_COPY.contact.subjectLabel[lang]}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={UI_COPY.contact.subjectPlaceholder[lang]}
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {UI_COPY.contact.messageLabel[lang]}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={UI_COPY.contact.messagePlaceholder[lang]}
                    className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.openMailBtn[lang]}</span>
                  </a>

                  <a
                    href={PROFILE.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.openTelegramBtn[lang]}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
