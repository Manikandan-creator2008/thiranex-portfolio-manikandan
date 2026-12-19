import React, { useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[580px] items-end overflow-hidden border-b border-white/[0.06] bg-[#09090B] sm:min-h-[640px] md:min-h-[600px] md:items-center lg:min-h-[680px]"
    >
      {/* Subtle matte-black ambient purple/pink glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 z-0 h-80 w-80 rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 z-0 h-72 w-72 rounded-full bg-[#EC4899]/8 blur-[130px]"
      />

      {/* Portrait layer: full-bleed background on mobile, seamlessly right-aligned on desktop */}
      {!imageError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 md:left-auto md:right-0 md:w-[56%] lg:w-[52%]"
        >
          <img
            src={PROFILE.photos.hero}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="hero-portrait-bw hero-portrait-blend h-full w-full select-none object-cover object-[50%_28%] md:object-[50%_26%]"
          />

          {/* Directional fades dissolving photo edges smoothly into matte black */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/35 to-transparent md:via-[#09090B]/20" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#09090B]/70 via-transparent to-transparent" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/35 to-transparent" />
          {/* Extra lower contrast scrim so mobile overlay text stays crisp without hiding the face */}
          <div className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#09090B] via-[#09090B]/78 to-transparent md:h-36 md:via-[#09090B]/45" />
        </div>
      )}

      {/* Foreground minimal welcome typography + primary CTAs */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-12 pt-56 sm:px-8 sm:pb-14 sm:pt-64 md:py-20">
        <div className="max-w-xl md:max-w-[56%] lg:max-w-[58%]">
          <h1 className="font-display text-[2.35rem] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)]">
            Hello, I&apos;m{' '}
            <span className="gradient-text">Manikandan</span>
          </h1>
          <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl lg:text-4xl drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]">
            Welcome to My Portfolio
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="gradient-accent gradient-accent-hover inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_28px_-10px_rgba(167,139,250,0.45)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-[#09090B]/65 px-5 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#F472B6]/70 hover:text-[#F472B6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </div>
        </div>
      </div>

      {/* Screen-reader accessible description for the hero portrait */}
      <span className="sr-only">
        {PROFILE.name} — {PROFILE.role}
      </span>
    </section>
  );
}
