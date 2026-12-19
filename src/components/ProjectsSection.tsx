import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarClock, Sprout } from 'lucide-react';
import { FALLBACK_PROJECTS, PROJECT_VISUALS } from '../data/portfolioData';
import { fetchProjects } from '../services/api';
import { useReveal } from '../hooks/useReveal';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    let active = true;

    fetchProjects()
      .then((response) => {
        if (!active) return;
        if (response.ok && Array.isArray(response.projects) && response.projects.length > 0) {
          setProjects(response.projects);
        }
        setLoadError(null);
      })
      .catch(() => {
        if (!active) return;
        setLoadError('Showing saved project details while the backend API reconnects.');
        setProjects(FALLBACK_PROJECTS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const markImageFailed = (slug: string) => {
    setFailedImages((prev) => ({ ...prev, [slug]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Projects</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected concepts and academic ideas
          </h2>
          <p className="mt-3 text-[15px] text-zinc-400">
            Hackathon work and planned software concepts illustrated with original visual artwork—without fabricated screenshots, links, or results.
          </p>
        </div>

        {loadError && (
          <p className="mt-4 text-xs text-zinc-400" role="status">
            {loadError}
          </p>
        )}

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-[420px] animate-pulse rounded-2xl border border-white/[0.06] bg-[#121218]"
                aria-hidden="true"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const isPlanned = project.status === 'Planned Project';
              const visual = PROJECT_VISUALS[project.slug];
              const showImage = Boolean(visual && !failedImages[project.slug]);

              return (
                <article
                  key={project.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121218] transition-all duration-200 hover:-translate-y-1 hover:border-[#A78BFA]/45 hover:bg-[#16161F]"
                >
                  {/* Illustrative concept image header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0B0B10]">
                    {showImage ? (
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(project.slug)}
                        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          visual.fit === 'contain' ? 'object-contain bg-[#0E100E]' : 'object-cover'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#121218] via-[#1B1329] to-[#121218] p-6 text-center">
                        {isPlanned ? (
                          <CalendarClock className="h-8 w-8 text-[#F472B6]" aria-hidden="true" />
                        ) : (
                          <Sprout className="h-8 w-8 text-[#A78BFA]" aria-hidden="true" />
                        )}
                        <span className="mt-2 font-display text-sm font-medium text-zinc-300">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121218]/90 via-[#121218]/25 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-medium text-[#F472B6]">
                        {project.status}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
                      {project.shortDescription}
                    </p>

                    <p className="mt-5 text-xs text-zinc-500">
                      {project.categories.join(' · ')}
                    </p>

                    {isPlanned && project.plannedFeatures && (
                      <p className="mt-3 text-xs text-zinc-400">
                        Includes {project.plannedFeatures.length} planned academic tracking modules.
                      </p>
                    )}

                    <div className="mt-auto pt-7">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 group-hover:border-[#A78BFA]/60 hover:bg-[#A78BFA]/12 hover:text-[#F472B6]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
