import React from 'react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SkillIcon } from './icons/TechIcons';

export function SkillsSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Technical Skills</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Core languages and web foundations
          </h2>
          <p className="mt-3 text-[15px] text-zinc-400">
            Technologies and fundamentals I am actively practicing through coursework, projects, and internship tasks.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_SKILLS.map((skill) => (
            <article
              key={skill.id}
              className="group rounded-2xl border border-white/[0.08] bg-[#121218] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#A78BFA]/45 hover:bg-[#16161F]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] transition-transform duration-200 group-hover:scale-105">
                  <SkillIcon id={skill.id} className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-zinc-400">{skill.category}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {skill.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
