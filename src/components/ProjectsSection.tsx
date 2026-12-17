import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import {
  Lang,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  UI_COPY,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span
              className="inline-block font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent)' }}
            >
              {UI_COPY.projects.sectionLabel[lang]}
            </span>
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {UI_COPY.projects.title[lang]}
            </h2>
            <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              {UI_COPY.projects.subtitle[lang]}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {UI_COPY.projects.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className="rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {filter.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border p-6 transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span
                    className="rounded-md px-2 py-0.5 font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {project.categoryLabel[lang]}
                  </span>

                  <div className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                    {project.version && <span>{project.version}</span>}
                    <span>·</span>
                    <span>{project.status[lang]}</span>
                  </div>
                </div>

                <h3
                  className="mt-4 text-xl font-bold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.name}
                </h3>

                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.tagline[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{UI_COPY.projects.detailsBtn[lang]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-3 text-xs font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>{UI_COPY.projects.liveBtn[lang]}</span>
                    </a>
                  )}
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Lock className="h-3 w-3" />
                    <span>{UI_COPY.projects.privateRepoLabel[lang]}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
