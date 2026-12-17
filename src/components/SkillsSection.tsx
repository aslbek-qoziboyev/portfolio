import React from 'react';
import { Lang, SKILL_GROUPS, UI_COPY } from '../data/portfolioData';

interface SkillsSectionProps {
  lang: Lang;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ lang }) => {
  return (
    <section
      id="skills"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <span
            className="inline-block font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--accent)' }}
          >
            {UI_COPY.skills.sectionLabel[lang]}
          </span>
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {UI_COPY.skills.title[lang]}
          </h2>
          <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {UI_COPY.skills.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                {group.title[lang]}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
