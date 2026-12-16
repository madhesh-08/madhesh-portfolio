import { motion } from 'framer-motion';
import { Presentation, Building2, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { WORKSHOPS } from '../data/portfolioData';

export default function Workshops() {
  return (
    <section id="workshops" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Community & Events"
          title="Workshops & Technical Participation"
          description="Active participation in AI-focused events and inter-collegiate engineering programs across Chennai."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {WORKSHOPS.map((workshop, idx) => (
            <motion.article
              key={workshop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-400">
                    <Presentation className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {workshop.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {workshop.title}
                </h3>

                <div className="mt-2 flex flex-col gap-1 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
                    <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {workshop.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    {workshop.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {workshop.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
