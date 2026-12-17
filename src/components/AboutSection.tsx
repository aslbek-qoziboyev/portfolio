import React from 'react';
import { Layers, ShieldCheck, Terminal } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolioData';

interface AboutSectionProps {
  lang: Lang;
}

const PILLAR_ICONS = [Layers, ShieldCheck, Terminal];

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section
      id="about"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span
              className="inline-block font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent)' }}
            >
              {UI_COPY.about.sectionLabel[lang]}
            </span>
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {UI_COPY.about.title[lang]}
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed sm:text-base lg:col-span-7" style={{ color: 'var(--text-secondary)' }}>
            {UI_COPY.about.paragraphs[lang].map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {UI_COPY.about.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            return (
              <div
                key={index}
                className="rounded-2xl border p-6"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {pillar.title[lang]}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {pillar.desc[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
