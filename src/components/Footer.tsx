import React from 'react';
import { Lang, PROFILE } from '../data/portfolioData';
import { VERSION_META } from '../lib/version';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="border-t py-8" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
        <div style={{ color: 'var(--text-secondary)' }}>
          © 2026 {PROFILE.name} · {PROFILE.location[lang]}
        </div>

        <div className="flex items-center gap-4 font-mono" style={{ color: 'var(--text-muted)' }}>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            github.com/aslbek-qoziboyev
          </a>
          <span>·</span>
          <a
            href={PROFILE.links.githubOrg}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            github.com/fentoph
          </a>
          <span>·</span>
          <span>{VERSION_META.tag}</span>
        </div>
      </div>
    </footer>
  );
};
