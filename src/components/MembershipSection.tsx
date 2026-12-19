import React from 'react';
import { Award } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function MembershipSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="membership"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A78BFA]">Professional Membership</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic engineering society
          </h2>
        </div>

        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121218] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#EC4899]/15">
                <Award className="h-6 w-6 text-[#A78BFA]" aria-hidden="true" />
              </div>
              <div className="max-w-2xl">
                <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                  {PROFILE.membership.statement}
                </h3>
                <p className="mt-3 text-sm text-zinc-400">
                  <span>{PROFILE.membership.type}</span>
                  <span className="mx-2 text-zinc-600" aria-hidden="true">·</span>
                  <span>{PROFILE.membership.organization}</span>
                </p>
              </div>
            </div>

            <div className="shrink-0 text-sm font-medium text-[#F472B6] md:text-right">
              {PROFILE.membership.validity}
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-zinc-500">Membership Type</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">{PROFILE.membership.type}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Institution</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">{PROFILE.membership.institution}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Validity</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200 tabular-nums">{PROFILE.membership.validity}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
