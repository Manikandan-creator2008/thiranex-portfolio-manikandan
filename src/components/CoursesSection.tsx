import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { COURSES_LIST } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function CoursesSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="courses"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Courses &amp; Learning</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Continuous learning in AI and engineering
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COURSES_LIST.map((course) => {
            const completed = course.status === 'Completed';
            return (
              <article
                key={course.id}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#121218] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#A78BFA]/40"
              >
                <div className="flex items-center gap-2 text-xs font-medium">
                  {completed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                      <span className="text-[#A78BFA]">Completed</span>
                    </>
                  ) : (
                    <>
                      <Clock className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                      <span className="text-[#F472B6]">In Progress</span>
                    </>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                  {course.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {course.summary}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
