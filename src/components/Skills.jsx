import { motion } from 'framer-motion';
import {
  Code2,
  BrainCircuit,
  Wrench,
  Terminal,
  Cpu,
  FileCode2,
  Boxes,
  Lightbulb,
  BookOpen,
  GitBranch,
  Layers,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'languages-markup': Code2,
  'cs-ml-foundations': BrainCircuit,
  'tools-workflow': Wrench,
};

const SKILL_ICONS = {
  Python: Terminal,
  'C++': Cpu,
  HTML: FileCode2,
  'Data Structures': Layers,
  'Object-Oriented Programming': Boxes,
  'Problem Solving': Lightbulb,
  'Basics of Machine Learning': BrainCircuit,
  'VS Code': Code2,
  'Jupyter Notebook': BookOpen,
  'Git Basics': GitBranch,
};

const ACCENT_STYLES = {
  sky: {
    badge: 'bg-sky-500/15 text-sky-400 border-sky-400/20',
    dot: 'bg-sky-400',
    topBar: 'from-sky-400 to-cyan-300',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-400 border-violet-400/20',
    dot: 'bg-violet-400',
    topBar: 'from-violet-500 to-fuchsia-400',
  },
  blue: {
    badge: 'bg-blue-500/15 text-blue-400 border-blue-400/20',
    dot: 'bg-blue-400',
    topBar: 'from-blue-500 to-sky-400',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="Core Skills & Engineering Toolkit"
          description="Languages, foundational computer science concepts, and developer tools I use to learn, build, and experiment with AI/ML workflows."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.sky;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card glass-card-hover relative flex flex-col overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBar}`}
                />

                <div className="mb-5 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}
                  >
                    <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-auto space-y-2.5">
                  {category.items.map((skill) => {
                    const ItemIcon = SKILL_ICONS[skill.name] || Code2;
                    return (
                      <li
                        key={skill.name}
                        className="group rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 transition hover:border-slate-700"
                      >
                        <div className="flex items-center gap-2.5">
                          <ItemIcon
                            className="h-4 w-4 shrink-0 text-sky-400 transition group-hover:text-violet-300"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-slate-100">
                            {skill.name}
                          </span>
                        </div>
                        <p className="mt-1 pl-6.5 text-xs leading-relaxed text-slate-400">
                          {skill.detail}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
