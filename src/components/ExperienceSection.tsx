import React from 'react';
import { Briefcase, Users } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function ExperienceSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Experience</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Internship and technical participation
          </h2>
        </div>

        <ol className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {EXPERIENCE_LIST.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-8"
            >
              <div className="flex items-start gap-3 sm:col-span-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04]">
                  {item.type === 'Internship' ? (
                    <Briefcase className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  ) : (
                    <Users className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.organization}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    <span>{item.type}</span>
                    {item.status && (
                      <>
                        <span className="mx-1.5 text-zinc-600" aria-hidden="true">·</span>
                        <span className="font-medium text-[#F472B6]">{item.status}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-8">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
