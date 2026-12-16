import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Network,
  ShieldAlert,
  Calendar,
  Building2,
  FolderGit2,
  ExternalLink,
  CheckCircle2,
  Clock,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  INTERNSHIP_EXPERIENCE,
  STAXTECH_INTERNSHIP,
} from '../data/portfolioData';

const PROJECT_ICONS = {
  'codealpha-network-sniffer': Network,
  'codealpha-phishing-awareness': ShieldAlert,
};

const ACCENT_STYLES = {
  sky: {
    topBar: 'from-sky-400 to-cyan-300',
    iconBox: 'border-sky-400/25 bg-sky-500/15 text-sky-400',
    badge: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
    button:
      'border-sky-400/40 bg-sky-500/15 text-sky-200 hover:border-sky-400/70 hover:bg-sky-500/25 hover:text-white',
  },
  violet: {
    topBar: 'from-violet-500 to-fuchsia-400',
    iconBox: 'border-violet-400/25 bg-violet-500/15 text-violet-400',
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    button:
      'border-violet-400/40 bg-violet-500/15 text-violet-200 hover:border-violet-400/70 hover:bg-violet-500/25 hover:text-white',
  },
};

export default function InternshipExperience() {
  const { organization, role, duration, description, projects } =
    INTERNSHIP_EXPERIENCE;

  return (
    <section id="internship-experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industry Internships"
          title="Internship Experience"
          description="Practical industry exposure across cybersecurity and hands-on real-world project workflows at CodeAlpha and StaxTech."
        />

        {/* Featured CodeAlpha Internship Overview Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="glass-card relative mb-8 overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
          />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15 text-sky-300 shadow-lg shadow-sky-500/10">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Completed
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-0.5 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    {duration}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {role}
                </h3>

                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  {organization}
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-left lg:text-right">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Deliverables
              </p>
              <p className="mt-0.5 font-display text-lg font-bold text-white">
                {projects.length} Completed Projects
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-800/80 pt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        </motion.article>

        {/* Completed Internship Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => {
            const ProjectIcon = PROJECT_ICONS[project.id] || ShieldCheck;
            const style = ACCENT_STYLES[project.accent] || ACCENT_STYLES.sky;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBar}`}
                />

                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${style.iconBox}`}
                    >
                      <ProjectIcon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <span
                      className={`rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${style.badge}`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-bold leading-snug text-white">
                    {project.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Technologies Used */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Clickable GitHub Repository Link */}
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${style.button}`}
                      >
                        <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                        <span>View GitHub Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-700/80 bg-slate-950/60 px-3.5 py-2 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        <span>
                          GitHub link pending — set{' '}
                          <code className="font-mono text-sky-300">githubUrl</code> in{' '}
                          <code className="font-mono text-slate-300">portfolioData.js</code>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* StaxTech Internship Entry */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="glass-card glass-card-hover relative mt-10 overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400"
          />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15 text-violet-300 shadow-lg shadow-violet-500/10">
                <Briefcase className="h-7 w-7" aria-hidden="true" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Completed
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-0.5 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    {STAXTECH_INTERNSHIP.duration}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {STAXTECH_INTERNSHIP.role}
                </h3>

                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  {STAXTECH_INTERNSHIP.organization}
                </p>
              </div>
            </div>

            <div className="max-w-xs shrink-0 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-left lg:text-right">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Experience
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-200">
                {STAXTECH_INTERNSHIP.experienceHighlight}
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-800/80 pt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {STAXTECH_INTERNSHIP.description}
          </p>

          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <h4 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
              Key Learning Outcomes
            </h4>
            <ul className="grid gap-3 sm:grid-cols-2">
              {STAXTECH_INTERNSHIP.learningOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
