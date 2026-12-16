import { motion } from 'framer-motion';
import { UserCheck, Languages, MapPin, GraduationCap, Sparkles, Download } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE, SOFT_SKILLS, SPOKEN_LANGUAGES } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Driven by Curiosity in AI, Machine Learning & Software Craft"
          description="Building a solid engineering foundation from Chennai, combining academic computer science concepts with practical internship exposure."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Professional Summary
              </div>

              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {PROFILE.summary}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Currently pursuing a{' '}
                <span className="font-medium text-slate-200">{PROFILE.degree}</span> at{' '}
                <span className="font-medium text-slate-200">{PROFILE.institution}</span>{' '}
                ({PROFILE.graduationSpan}), I focus on strengthening problem-solving abilities
                through Data Structures, Object-Oriented Programming, Python, and C++ while
                actively exploring end-to-end AI/ML workflows and modern AI-assisted development
                tools.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-5 border-t border-slate-800/80 pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Based in</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Academic Track</p>
                    <p className="text-sm font-semibold text-white">BE CSE (AI &amp; ML)</p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110"
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Soft Skills & Languages Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Soft Skills
                  </h3>
                  <p className="text-xs text-slate-400">
                    Collaboration &amp; professional mindset
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5 text-sm font-medium text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Spoken Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Languages
                  </h3>
                  <p className="text-xs text-slate-400">
                    Communication proficiencies
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div
                    key={lang.language}
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-white">
                      {lang.language}
                    </span>
                    <span className="rounded-md border border-sky-400/20 bg-sky-500/10 px-2.5 py-0.5 font-mono text-xs text-sky-300">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
