import React, { useState } from 'react';
import { EXPERIENCE_LIST, PROFILE, TECHNICAL_SKILLS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

type AboutTab = 'skills' | 'experience' | 'education';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('skills');
  const [imageError, setImageError] = useState(false);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const tabs: { id: AboutTab; label: string }[] = [
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
  ];

  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#8B5CF6]/14 via-transparent to-[#EC4899]/10 blur-2xl"
              />
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#121218] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
                {!imageError ? (
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={PROFILE.photos.about}
                      alt={`${PROFILE.name} wearing a sandal colour shirt`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="about-portrait-tone h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    {/* Subtle professional lighting vignette around background edges, keeping face clear */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse 75% 70% at 50% 34%, transparent 50%, rgba(9, 9, 11, 0.42) 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090B]/70 via-[#09090B]/20 to-transparent"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-[#121218] p-8 text-center">
                    <span className="font-display text-2xl font-bold text-white">{PROFILE.name}</span>
                    <span className="mt-1 text-sm text-zinc-400">{PROFILE.college}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A78BFA]">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Passionate about learning and building practical software
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
              {PROFILE.aboutIntro}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-400">
              <span>
                <strong className="font-medium text-zinc-200">Goal:</strong> {PROFILE.careerGoal}
              </span>
              <span className="hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
              <span>
                <strong className="font-medium text-zinc-200">Creative Side:</strong> Drawing and Arts
              </span>
            </div>

            <div className="mt-9">
              <div
                role="tablist"
                aria-label="About details"
                className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#121218] p-1"
              >
                {tabs.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      id={`about-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`about-panel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                        selected
                          ? 'bg-gradient-to-r from-[#8B5CF6]/25 to-[#EC4899]/20 text-white shadow-sm'
                          : 'text-zinc-400 hover:text-[#F472B6]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`about-panel-${activeTab}`}
                aria-labelledby={`about-tab-${activeTab}`}
                className="mt-6 min-h-[180px] border-t border-white/[0.08] pt-6"
              >
                {activeTab === 'skills' && (
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {TECHNICAL_SKILLS.map((skill) => (
                      <li key={skill.id} className="space-y-1">
                        <p className="text-sm font-semibold text-white">{skill.name}</p>
                        <p className="text-xs text-zinc-400">{skill.category}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'experience' && (
                  <ul className="space-y-5">
                    {EXPERIENCE_LIST.map((item) => (
                      <li key={item.id} className="space-y-1">
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                          {item.status && (
                            <span className="ml-2 text-xs font-medium text-[#F472B6]">
                              · {item.status}
                            </span>
                          )}
                        </p>
                        <p className="text-xs font-medium text-[#A78BFA]">{item.organization}</p>
                        <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'education' && (
                  <div className="space-y-3">
                    <p className="text-base font-semibold text-white">{PROFILE.course}</p>
                    <p className="text-sm font-medium text-[#A78BFA]">{PROFILE.college}</p>
                    <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                      Core academic focus on programming foundations, data structures, web technologies, software development principles, and emerging Artificial Intelligence concepts.
                    </p>
                    <p className="pt-1 text-xs text-zinc-400">
                      Interests: {PROFILE.interestsList.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
