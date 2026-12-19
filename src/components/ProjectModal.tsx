import React, { useEffect, useState } from 'react';
import { CalendarClock, CheckCircle2, Layers, Sprout, X } from 'lucide-react';
import { PROJECT_VISUALS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPlanned = project.status === 'Planned Project';
  const visual = PROJECT_VISUALS[project.slug];

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#121218] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/55 text-zinc-200 backdrop-blur-sm transition-colors hover:bg-black/80 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {visual && !imageError && (
          <div className="border-b border-white/[0.08] bg-[#0E100E]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={visual.src}
                alt={visual.alt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`h-full w-full ${
                  visual.fit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>
            <p className="border-t border-white/[0.06] bg-[#101016] px-6 py-2.5 text-xs text-zinc-400">
              {visual.caption}
            </p>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04]">
              {isPlanned ? (
                <CalendarClock className="h-5 w-5 text-[#F472B6]" aria-hidden="true" />
              ) : (
                <Sprout className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
              )}
            </div>
            <p className="text-xs font-medium text-[#A78BFA]">{project.status}</p>
          </div>

          <h2
            id="project-modal-title"
            className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-1 text-base font-medium text-zinc-300">{project.subtitle}</p>

          <p className="mt-3 text-xs text-zinc-400">
            {project.categories.join(' · ')}
          </p>

          <div className="mt-6 border-t border-white/[0.08] pt-6">
            <h3 className="font-display text-sm font-semibold text-white">Overview</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-300">
              {project.fullDescription}
            </p>
          </div>

          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <div className="mt-6 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold text-white">
                  Planned Features
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.plannedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-snug text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 border-t border-white/[0.08] pt-5">
            {isPlanned ? (
              <p className="text-xs leading-relaxed text-zinc-400">
                Note: TaskFlow is currently a planned project concept. Live links and repository URLs will be added once development begins.
              </p>
            ) : (
              <p className="text-xs leading-relaxed text-zinc-400">
                Hackathon project concept focused on AI-assisted agricultural quality assessment.
              </p>
            )}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#A78BFA]/60 hover:text-[#F472B6]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
