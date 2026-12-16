import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
  Sparkles,
  GraduationCap,
  Briefcase,
  Cpu,
  Linkedin,
  ChevronDown,
  Download,
} from 'lucide-react';
import NeuralBackground from './NeuralBackground';
import { PROFILE } from '../data/portfolioData';
import profilePhoto from '../assets/madhesh-profile.jpg';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Animated neural canvas + ambient glows */}
      <NeuralBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sky-500/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Core Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{PROFILE.tagline}</span>
            <span className="text-slate-500" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1 text-sky-300">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{PROFILE.name}</span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110"
            >
              View My Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110"
            >
              <Download
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-800/80"
            >
              <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          {/* Quick Verified Metadata Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-sm text-slate-400">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition hover:text-sky-300"
            >
              <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: AI/ML Profile Console Card (Strictly Authentic Data) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-7">
            {/* Subtle top accent line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
            />

            {/* Window header */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  madhesh_profile.py
                </span>
              </div>
              <span className="rounded-md border border-sky-400/20 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                AI &amp; ML
              </span>
            </div>

            {/* Structured Authentic Profile Snapshot */}
            <div className="space-y-4">
              {/* Portrait Identity Header */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
                <div className="relative shrink-0 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-violet-500 p-[2px] shadow-lg shadow-sky-500/20">
                  <div className="overflow-hidden rounded-[14px] bg-slate-950">
                    <img
                      src={profilePhoto}
                      alt={`Portrait of ${PROFILE.name}`}
                      loading="eager"
                      decoding="async"
                      className="h-20 w-20 object-cover object-top sm:h-24 sm:w-24"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    CSE (AI &amp; ML)
                  </div>
                  <h2 className="mt-1.5 truncate font-display text-lg font-bold text-white sm:text-xl">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs leading-snug text-slate-400">
                    {PROFILE.tagline}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-sky-300">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Education ({PROFILE.graduationSpan})
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {PROFILE.degree}
                  </p>
                  <p className="text-xs text-slate-400">{PROFILE.institution}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Internship Experience
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    AI/ML Intern — STAXTECH
                  </p>
                  <p className="text-xs text-slate-400">
                    1 Month • End-to-end AI/ML workflows &amp; data handling
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Core Technical Focus
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['Python', 'C++', 'HTML', 'Data Structures', 'OOP', 'ML Basics'].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-700/70 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-slate-500 transition hover:text-sky-400 sm:flex"
      >
        <span className="font-mono text-[11px] tracking-widest uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
