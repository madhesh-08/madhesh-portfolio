import { motion } from 'framer-motion';
import {
  GraduationCap,
  BrainCircuit,
  ShieldCheck,
  MapPin,
  Calendar,
  Clock,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TIMELINE_ITEMS } from '../data/portfolioData';

const TIMELINE_ICONS = {
  education: GraduationCap,
  'ai-ml': BrainCircuit,
  cybersecurity: ShieldCheck,
};

const TIMELINE_ACCENTS = {
  sky: {
    node: 'border-sky-400/50 bg-sky-950/95 text-sky-300 shadow-[0_0_22px_rgba(56,189,248,0.28)]',
    badge: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
    org: 'text-sky-300',
    cardBorder: 'border-sky-500/20 hover:border-sky-400/45',
    topBar: 'from-sky-400 via-blue-500 to-indigo-500',
    tag: 'border-sky-400/20 bg-sky-500/10 text-sky-200',
  },
  violet: {
    node: 'border-violet-400/50 bg-violet-950/95 text-violet-300 shadow-[0_0_22px_rgba(139,92,246,0.3)]',
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
    org: 'text-violet-300',
    cardBorder: 'border-violet-500/20 hover:border-violet-400/45',
    topBar: 'from-violet-500 via-purple-500 to-fuchsia-400',
    tag: 'border-violet-400/20 bg-violet-500/10 text-violet-200',
  },
  cyan: {
    node: 'border-cyan-400/50 bg-slate-950/95 text-cyan-300 shadow-[0_0_22px_rgba(34,211,238,0.28)]',
    badge: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
    org: 'text-cyan-300',
    cardBorder: 'border-cyan-500/20 hover:border-cyan-400/45',
    topBar: 'from-cyan-400 via-sky-500 to-violet-500',
    tag: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200',
  },
};

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Experience"
          title="Academic & Internship Timeline"
          description="Undergraduate Computer Science (AI & ML) foundation paired with hands-on AI/ML and Cybersecurity internship experience."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Glowing vertical timeline connector */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-0.5 bg-gradient-to-b from-sky-400 via-violet-500 to-cyan-400/30 shadow-[0_0_16px_rgba(99,102,241,0.5)] sm:left-6"
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = TIMELINE_ICONS[item.type] || GraduationCap;
              const style = TIMELINE_ACCENTS[item.accent] || TIMELINE_ACCENTS.sky;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  className="relative pl-14 sm:pl-18"
                >
                  {/* Glowing Timeline Node */}
                  <div
                    className={`absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${style.node}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  {/* Timeline Card */}
                  <div
                    className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${style.cardBorder}`}
                  >
                    {/* Subtle gradient top bar */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBar}`}
                    />

                    {/* Top Meta Row: Category Badge + Date Labels */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${style.badge}`}
                      >
                        {item.badge}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/75 px-2.5 py-1 font-mono text-xs text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                          {item.period}
                        </span>
                        {item.duration && (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/75 px-2.5 py-1 font-mono text-xs text-slate-300">
                            <Clock className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                            {item.duration}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Role / Degree */}
                    <h3 className="mt-3.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    {/* Institution / Company + Location */}
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                      <span className={`font-semibold ${style.org}`}>
                        {item.organization}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                      {item.description}
                    </p>

                    {/* Optional Visual Focus Tags */}
                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className={`rounded-lg border px-3 py-1 text-xs font-medium ${style.tag}`}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
