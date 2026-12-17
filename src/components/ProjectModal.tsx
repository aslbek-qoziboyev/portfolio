import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Lock, X } from 'lucide-react';
import { Lang, ProjectItem, UI_COPY } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, lang, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span
                className="rounded-md px-2 py-0.5 font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {project.categoryLabel[lang]}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {project.status[lang]}
              </span>
              {project.version && (
                <span
                  className="rounded-md border px-2 py-0.5"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {project.version}
                </span>
              )}
              <span style={{ color: 'var(--text-muted)' }}>· {project.timeline}</span>
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary */}
        <p
          className="mt-4 text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description[lang]}
        </p>

        {/* Problem Solved */}
        <div
          className="mt-6 rounded-xl border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            {UI_COPY.projects.modalProblem[lang]}
          </h4>
          <p
            className="mt-1.5 text-sm leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.problemSolved[lang]}
          </p>
        </div>

        {/* Capabilities */}
        <div className="mt-6 space-y-2.5">
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            {UI_COPY.projects.modalFeatures[lang]}
          </h4>
          <ul className="space-y-2">
            {project.implementedFeatures[lang].map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent)' }}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Platforms */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <h4
              className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {UI_COPY.projects.modalStack[lang]}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border px-2 py-0.5 font-mono text-xs"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4
              className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {UI_COPY.projects.modalPlatforms[lang]}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-md border px-2 py-0.5 font-mono text-xs"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div
          className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>{UI_COPY.projects.liveBtn[lang]}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <span
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{UI_COPY.projects.privateRepoLabel[lang]}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
