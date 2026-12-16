import { motion } from 'framer-motion';
import {
  FolderGit2,
  PlusCircle,
  ExternalLink,
  Code2,
  Info,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const hasOnlyPlaceholders = PROJECTS.every((project) => project.isPlaceholder);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio Showcase"
          title="Projects & Engineering Builds"
          description="Structured project showcase ready for verified AI/ML and software development repositories."
        />

        {hasOnlyPlaceholders && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex items-start gap-3.5 rounded-2xl border border-sky-400/25 bg-sky-500/10 p-4 sm:p-5"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
            <div className="text-sm leading-relaxed text-slate-300">
              <p className="font-semibold text-white">
                Project Placeholders — Ready for Real Work
              </p>
              <p className="mt-1 text-slate-300/90">
                No fabricated projects, fake metrics, or placeholder GitHub URLs are displayed here.
                To publish a real project, update the{' '}
                <code className="rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                  PROJECTS
                </code>{' '}
                array in{' '}
                <code className="rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                  src/data/portfolioData.js
                </code>{' '}
                and set{' '}
                <code className="rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-xs text-violet-300">
                  isPlaceholder: false
                </code>
                .
              </p>
            </div>
          </motion.div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-2xl p-6 transition ${
                project.isPlaceholder
                  ? 'border border-dashed border-slate-700/80 bg-slate-950/50 backdrop-blur-md hover:border-sky-400/40'
                  : 'glass-card glass-card-hover'
              }`}
            >
              <div>
                {/* Header badge */}
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      project.isPlaceholder
                        ? 'border-slate-700/80 bg-slate-900/80 text-slate-400'
                        : 'border-violet-400/25 bg-violet-500/15 text-violet-300'
                    }`}
                  >
                    {project.isPlaceholder ? (
                      <PlusCircle className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      project.isPlaceholder
                        ? 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                        : 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                    }`}
                  >
                    {project.isPlaceholder ? project.slotLabel : project.category}
                  </span>
                </div>

                {/* Title & Summary */}
                <p className="font-mono text-xs text-slate-400">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      <Code2 className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions (Only render active links for real projects) */}
                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  {project.isPlaceholder ? (
                    <p className="font-mono text-xs text-slate-500">
                      Status: Template slot awaiting verified repository
                    </p>
                  ) : (
                    <div className="flex items-center gap-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-sky-200"
                        >
                          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                          Source Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition hover:text-violet-200"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
