import React from 'react';
import {
  ArrowDownRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-mono"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{UI_COPY.hero.eyebrow[lang]}</span>
              <span style={{ color: 'var(--border-strong)' }}>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                {PROFILE.location[lang]}
              </span>
            </div>

            <div className="space-y-4">
              <h1
                className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
                style={{ color: 'var(--text-primary)' }}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>
              <p
                className="max-w-2xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--text-secondary)' }}
              >
                {UI_COPY.hero.subheadline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>{UI_COPY.hero.ctaProjects[lang]}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Mail className="h-4 w-4" />
                <span>{UI_COPY.hero.ctaContact[lang]}</span>
              </a>
            </div>

            {/* Direct Verified Profiles */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={PROFILE.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Send className="h-3.5 w-3.5" />
                <span>{PROFILE.links.telegramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Engineering Profile & Metadata */}
          <div className="lg:col-span-5">
            <div
              className="mx-auto max-w-sm rounded-2xl border p-5 shadow-sm sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className="flex items-center gap-3.5 border-b pb-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent)',
                  }}
                >
                  AQ
                </div>
                <div className="min-w-0">
                  <div
                    className="truncate text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PROFILE.name}
                  </div>
                  <div
                    className="truncate text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {PROFILE.role[lang]}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div
                  className="flex items-center justify-between border-b pb-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    {UI_COPY.hero.metaOrgLabel[lang]}
                  </span>
                  <span className="font-mono font-medium" style={{ color: 'var(--text-primary)' }}>
                    {PROFILE.organization}
                  </span>
                </div>
                <div
                  className="flex items-center justify-between border-b pb-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    {UI_COPY.hero.metaLocationLabel[lang]}
                  </span>
                  <span className="font-mono font-medium" style={{ color: 'var(--text-primary)' }}>
                    {PROFILE.location[lang]}
                  </span>
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <span style={{ color: 'var(--text-muted)' }}>
                    {UI_COPY.hero.metaFocusLabel[lang]}
                  </span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {UI_COPY.hero.metaFocusValue[lang]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
