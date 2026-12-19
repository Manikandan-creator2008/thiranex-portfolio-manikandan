import React, { useState } from 'react';
import { BrainCircuit, ChevronDown, Code2, Globe } from 'lucide-react';
import { INTEREST_AREAS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function InterestIcon({ id }: { id: string }) {
  const cls = 'h-5 w-5 text-[#A78BFA] transition-colors duration-200 group-hover:text-[#F472B6]';
  switch (id) {
    case 'web-development':
      return <Globe className={cls} aria-hidden="true" />;
    case 'software-development':
      return <Code2 className={cls} aria-hidden="true" />;
    default:
      return <BrainCircuit className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>('web-development');
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const toggleCard = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="services"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Areas of Interest</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Domains I am learning and exploring
          </h2>
          <p className="mt-3 text-[15px] text-zinc-400">
            These represent the technical areas where I am building hands-on experience as a student. Select any card to read more.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INTEREST_AREAS.map((area) => {
            const isOpen = expandedId === area.id;
            return (
              <button
                key={area.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleCard(area.id)}
                className={`group flex h-full flex-col rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 ${
                  isOpen
                    ? 'border-[#A78BFA]/55 bg-[#161621]'
                    : 'border-white/[0.08] bg-[#121218] hover:border-[#F472B6]/40 hover:bg-[#16161F]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04]">
                    <InterestIcon id={area.id} />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {area.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {area.summary}
                </p>

                {isOpen && (
                  <div className="mt-4 border-t border-white/[0.08] pt-4">
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {area.details}
                    </p>
                    <p className="mt-3 text-xs text-zinc-400">
                      {area.focusTopics.join(' · ')}
                    </p>
                  </div>
                )}

                <div className="mt-auto flex items-center gap-1.5 pt-5 text-xs font-medium text-[#A78BFA] transition-colors group-hover:text-[#F472B6]">
                  <span>{isOpen ? 'Show less' : 'Learn more'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
