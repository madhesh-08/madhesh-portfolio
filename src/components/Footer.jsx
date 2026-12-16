import { Mail, Linkedin, Phone, ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#030612] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 font-display text-sm font-bold text-slate-950">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-400">
                  {PROFILE.degree} • {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          {/* Quick section links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-slate-400 transition hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social & Contact Icons */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Madhesh B"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile of Madhesh B"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Call Madhesh B"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-violet-300"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#hero"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {year} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Chennai, India • {PROFILE.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
