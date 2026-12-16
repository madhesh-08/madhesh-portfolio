import { motion } from 'framer-motion';
import { Award, Cloud, Sparkles, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CERTIFICATIONS } from '../data/portfolioData';

const CERT_ICONS = {
  'ey-microsoft-ai': Sparkles,
  'aws-cloud-quest': Cloud,
  'edunet-aicte-fullstack': Award,
};

const CERT_COLORS = {
  sky: {
    iconBox: 'bg-sky-500/15 text-sky-400 border-sky-400/25',
    badge: 'text-sky-300 border-sky-400/25 bg-sky-500/10',
    glow: 'from-sky-400/20 to-transparent',
  },
  violet: {
    iconBox: 'bg-violet-500/15 text-violet-400 border-violet-400/25',
    badge: 'text-violet-300 border-violet-400/25 bg-violet-500/10',
    glow: 'from-violet-500/20 to-transparent',
  },
  blue: {
    iconBox: 'bg-blue-500/15 text-blue-400 border-blue-400/25',
    badge: 'text-blue-300 border-blue-400/25 bg-blue-500/10',
    glow: 'from-blue-500/20 to-transparent',
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & Structured Learning"
          description="Industry-recognized programs covering AI readiness, cloud fundamentals, and full-stack web development with AI tools."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.id] || Award;
            const style = CERT_COLORS[cert.accent] || CERT_COLORS.sky;

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br ${style.glow} blur-2xl`}
                />

                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${style.iconBox}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Completed
                    </span>
                  </div>

                  <p className="font-mono text-xs font-medium tracking-wide text-slate-400">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                </div>

                <p className="mt-5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-400">
                  {cert.focus}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
