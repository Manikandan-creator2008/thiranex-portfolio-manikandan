import React from 'react';

interface IconProps {
  className?: string;
}

export function CLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M32 6L55 19.25V44.75L32 58L9 44.75V19.25L32 6Z" fill="#659AD2" fillOpacity="0.16" stroke="#659AD2" strokeWidth="2.5" />
      <path
        d="M42.8 25.2C40.4 21.8 36.5 19.8 32 19.8C24.7 19.8 19.2 25 19.2 32C19.2 39 24.7 44.2 32 44.2C36.6 44.2 40.5 42.1 42.9 38.6L37.4 35.1C36.2 37 34.3 38 32 38C28.3 38 25.8 35.5 25.8 32C25.8 28.5 28.3 26 32 26C34.2 26 36.1 26.9 37.3 28.7L42.8 25.2Z"
        fill="#A8C9EE"
      />
    </svg>
  );
}

export function JavaLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M26 24C23 20 28 16 25 11" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M35 23C32 19 37 15 34 10" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M16 30H42V40C42 46.6 36.6 52 30 52H28C21.4 52 16 46.6 16 40V30Z"
        fill="#ED8B00"
        fillOpacity="0.18"
        stroke="#ED8B00"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M42 32H46C49.3 32 52 34.7 52 38C52 41.3 49.3 44 46 44H42" stroke="#ED8B00" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M13 56H47" stroke="#A8C9EE" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function HtmlLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M12 10H52L48.2 48.2L32 54L15.8 48.2L12 10Z" fill="#E34F26" fillOpacity="0.18" stroke="#E34F26" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M42.5 21H21.5L22.4 30.2H41.4L40 43.2L32 45.8L24 43.2L23.4 37.2H28.4L28.7 39.8L32 40.9L35.3 39.8L35.8 34.8H18.1"
        stroke="#F58D6E"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CssLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M12 10H52L48.2 48.2L32 54L15.8 48.2L12 10Z" fill="#2965F1" fillOpacity="0.18" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M21 21H43L41.8 30.5H25.2M41.8 30.5L40.4 42.8L32 45.6L23.6 42.8L23 36.8"
        stroke="#7FB3FF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JavaScriptLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="10" width="44" height="44" rx="8" fill="#F7DF1E" fillOpacity="0.16" stroke="#F7DF1E" strokeWidth="2.5" />
      <path d="M29 28V41.5C29 44.3 27.1 46 24.4 46C22.4 46 20.9 45 20.2 43.4" stroke="#F7DF1E" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M44.5 31.2C43.7 29.6 42.1 28.6 39.8 28.6C36.8 28.6 35 30.3 35 32.5C35 34.9 36.9 35.9 39.7 36.9C42.5 37.9 44.5 39 44.5 41.7C44.5 44.4 42.3 46.2 39 46.2C36.2 46.2 34.3 45 33.4 43"
        stroke="#F7DF1E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DataStructuresLogo({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="14" r="6" fill="#A78BFA" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="2.5" />
      <circle cx="16" cy="36" r="6" fill="#F472B6" fillOpacity="0.2" stroke="#F472B6" strokeWidth="2.5" />
      <circle cx="48" cy="36" r="6" fill="#F472B6" fillOpacity="0.2" stroke="#F472B6" strokeWidth="2.5" />
      <circle cx="24" cy="52" r="5" fill="#A78BFA" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="2.2" />
      <circle cx="40" cy="52" r="5" fill="#A78BFA" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="2.2" />
      <path d="M27.8 18.6L19.9 31.1M36.2 18.6L44.1 31.1M18.9 41.3L21.5 47.5M45.1 41.3L42.5 47.5" stroke="#D4D4D8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SkillIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'c':
      return <CLogo className={className} />;
    case 'java':
      return <JavaLogo className={className} />;
    case 'html':
      return <HtmlLogo className={className} />;
    case 'css':
      return <CssLogo className={className} />;
    case 'javascript':
      return <JavaScriptLogo className={className} />;
    case 'dsa':
    default:
      return <DataStructuresLogo className={className} />;
  }
}

export function LinkedInIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.1H5.93V17.34H8.34ZM7.14 9.11A1.4 1.4 0 1 0 7.14 6.31A1.4 1.4 0 1 0 7.14 9.11ZM18.07 17.34V13.38C18.07 11.26 16.94 10.27 15.43 10.27C14.21 10.27 13.67 10.94 13.36 11.41V10.43H10.96C10.99 11.11 10.96 17.34 10.96 17.34H13.36V13.3C13.36 13.08 13.38 12.86 13.44 12.7C13.62 12.26 14.01 11.8 14.68 11.8C15.55 11.8 15.9 12.46 15.9 13.43V17.34H18.07Z" />
    </svg>
  );
}

export function GitHubIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.41 9.51 19.57C7 20.05 6.35 18.95 6.15 18.38C6.04 18.09 5.55 17.2 5.12 16.96C4.77 16.77 4.27 16.29 5.11 16.28C5.9 16.27 6.46 17.02 6.65 17.33C7.55 18.88 8.99 18.44 9.56 18.17C9.65 17.5 9.91 17.05 10.2 16.79C7.98 16.53 5.66 15.65 5.66 11.75C5.66 10.64 6.05 9.72 6.69 9.01C6.59 8.75 6.24 7.7 6.79 6.29C6.79 6.29 7.63 6.02 9.54 7.34C10.34 7.11 11.19 7 12.04 7C12.89 7 13.74 7.11 14.54 7.34C16.45 6.01 17.29 6.29 17.29 6.29C17.84 7.7 17.49 8.75 17.39 9.01C18.03 9.72 18.42 10.63 18.42 11.75C18.42 15.66 16.09 16.53 13.86 16.79C14.23 17.11 14.55 17.73 14.55 18.7C14.55 20.08 14.54 21.19 14.54 21.53C14.54 21.8 14.72 22.12 15.23 22.02C19.19 20.66 22 16.83 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM7.6 4A3.6 3.6 0 0 0 4 7.6V16.4A3.6 3.6 0 0 0 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6A3.6 3.6 0 0 0 16.4 4H7.6ZM17.25 5.5A1.25 1.25 0 1 1 17.25 8A1.25 1.25 0 1 1 17.25 5.5ZM12 7A5 5 0 1 1 12 17A5 5 0 1 1 12 7ZM12 9A3 3 0 1 0 12 15A3 3 0 1 0 12 9Z" />
    </svg>
  );
}

export function SocialIcon({ id, className }: { id: 'linkedin' | 'github' | 'instagram'; className?: string }) {
  switch (id) {
    case 'linkedin':
      return <LinkedInIcon className={className} />;
    case 'github':
      return <GitHubIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
  }
}
