import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, Loader2, Mail, Send, X } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { checkResumeStatus, getApiUrl, submitContactForm } from '../services/api';
import { useReveal } from '../hooks/useReveal';
import { SocialIcon } from './icons/TechIcons';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    let active = true;
    checkResumeStatus().then((available) => {
      if (active) setResumeAvailable(available);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!showResumeModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowResumeModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showResumeModal]);

  const handleDownloadClick = () => {
    if (resumeAvailable) {
      const link = document.createElement('a');
      link.href = getApiUrl('/api/resume');
      link.download = 'Manikandan_V_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setShowResumeModal(true);
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const validate = (): string | null => {
    if (form.fullName.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      return 'Please enter a subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationError = validate();
    if (validationError) {
      setFeedback({ type: 'error', text: validationError });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await submitContactForm({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        website: form.website,
      });
      setFeedback({
        type: 'success',
        text: response.message || 'Your message has been sent successfully!',
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#A78BFA]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s connect and collaborate
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
              Whether it&apos;s an internship opportunity, hackathon collaboration, or a project discussion, feel free to send a message.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#121218] p-4 transition-colors hover:border-[#A78BFA]/45"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                  <Mail className="h-4 w-4 text-[#A78BFA] transition-colors group-hover:text-[#F472B6]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <p className="truncate text-sm font-medium text-zinc-100 group-hover:text-[#F472B6]">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <div className="pt-2">
                <p className="mb-3 text-xs text-zinc-500">Social Profiles</p>
                <div className="flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.08] bg-[#121218] px-4 py-2 text-sm font-medium text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/50 hover:text-[#F472B6]"
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Download CV placed below contact info and social links */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[#A78BFA]/45 bg-[#A78BFA]/[0.09] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F472B6]/70 hover:bg-[#A78BFA]/[0.16]"
                >
                  <Download className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.08] bg-[#121218] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Submissions are securely forwarded through the Express backend to Google Sheets with timestamp logging.
              </p>

              {/* Hidden honeypot field against automated spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-zinc-200">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="Your full name"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0B0B10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#A78BFA] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-200">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="you@example.com"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0B0B10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#A78BFA] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="block text-sm font-medium text-zinc-200">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={form.subject}
                  onChange={handleChange}
                  disabled={submitting}
                  placeholder="Internship inquiry, project idea, or greeting"
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0B0B10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#A78BFA] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-sm font-medium text-zinc-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={3000}
                  value={form.message}
                  onChange={handleChange}
                  disabled={submitting}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/12 bg-[#0B0B10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#A78BFA] focus:outline-none disabled:opacity-60"
                />
              </div>

              {feedback && (
                <div
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                    feedback.type === 'success'
                      ? 'border-[#A78BFA]/40 bg-[#A78BFA]/10 text-zinc-100'
                      : 'border-[#F472B6]/45 bg-[#F472B6]/10 text-zinc-100'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-500">
                  All fields are required.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="gradient-accent gradient-accent-hover inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(236,72,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(167,139,250,0.5)] active:translate-y-0 disabled:opacity-70 disabled:shadow-none disabled:hover:translate-y-0 sm:w-auto sm:min-w-[180px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showResumeModal && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-md rounded-2xl border border-white/12 bg-[#121218] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowResumeModal(false)}
              aria-label="Close resume notice"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 id="resume-dialog-title" className="font-display text-lg font-semibold text-white">
              Resume PDF Coming Soon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              This Download CV button is connected and ready for the real PDF resume. No placeholder file is served to avoid broken or fake downloads.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              To activate direct download, place the resume at{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[#C4B5FD]">
                public/resume/Manikandan_V_Resume.pdf
              </code>
              .
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="gradient-accent gradient-accent-hover min-h-[40px] rounded-lg px-5 py-2 text-sm font-medium text-white transition-opacity"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
