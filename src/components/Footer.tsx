import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0B10] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {PROFILE.course} · {PROFILE.college}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(item.id);
                }}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-[#F472B6]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} profile`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-[#A78BFA]/50 hover:text-[#F472B6]"
              >
                <SocialIcon id={link.id} className="h-4 w-4" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollTo('home')}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-[#A78BFA]/50 hover:text-[#F472B6]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center text-xs text-zinc-500 sm:text-left">
          <p className="tabular-nums">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
