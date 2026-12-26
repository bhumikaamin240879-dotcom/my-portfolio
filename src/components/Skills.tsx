import { motion } from 'framer-motion';
import { Binary, Boxes, Code2, ShieldCheck, Terminal } from 'lucide-react';
import { SectionHeading, TiltCard, type CardAccent } from './MotionPrimitives';
import { portfolioData } from '../data/portfolioData';

const SKILL_THEMES: Record<
  string,
  {
    icon: React.ReactNode;
    accent: CardAccent;
    iconBox: string;
    label: string;
    bar: string;
  }
> = {
  cpp: {
    icon: <Code2 className="w-5 h-5" />,
    accent: 'indigo',
    iconBox: 'bg-indigo-100 border-indigo-200 text-indigo-600 dark:bg-indigo-500/20 dark:border-indigo-500/30 dark:text-indigo-300',
    label: 'text-indigo-600 dark:text-indigo-400',
    bar: 'from-indigo-500 to-blue-500',
  },
  python: {
    icon: <Terminal className="w-5 h-5" />,
    accent: 'amber',
    iconBox: 'bg-amber-100 border-amber-200 text-amber-600 dark:bg-amber-500/20 dark:border-amber-500/30 dark:text-amber-300',
    label: 'text-amber-600 dark:text-amber-400',
    bar: 'from-amber-500 to-orange-500',
  },
  'cyber-security': {
    icon: <ShieldCheck className="w-5 h-5" />,
    accent: 'emerald',
    iconBox: 'bg-emerald-100 border-emerald-200 text-emerald-600 dark:bg-emerald-500/20 dark:border-emerald-500/30 dark:text-emerald-300',
    label: 'text-emerald-600 dark:text-emerald-400',
    bar: 'from-emerald-500 to-teal-500',
  },
  dsa: {
    icon: <Binary className="w-5 h-5" />,
    accent: 'cyan',
    iconBox: 'bg-sky-100 border-sky-200 text-sky-600 dark:bg-sky-500/20 dark:border-sky-500/30 dark:text-sky-300',
    label: 'text-sky-600 dark:text-sky-400',
    bar: 'from-cyan-500 to-sky-500',
  },
  oops: {
    icon: <Boxes className="w-5 h-5" />,
    accent: 'pink',
    iconBox: 'bg-pink-100 border-pink-200 text-pink-600 dark:bg-pink-500/20 dark:border-pink-500/30 dark:text-pink-300',
    label: 'text-pink-600 dark:text-pink-400',
    bar: 'from-pink-500 to-rose-500',
  },
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="py-24 relative bg-white/45 dark:bg-[#060a17]/50 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Competencies"
          titlePrefix="Technical"
          titleHighlight="Skills"
          subtitle="Core programming and cyber security skills I focus on across academics and projects."
        />

        {/* Exact 5 Colorful Animated Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, idx) => {
            const theme = SKILL_THEMES[skill.id] ?? SKILL_THEMES.cpp;
            return (
              <TiltCard
                key={skill.id}
                accent={theme.accent}
                delay={idx * 0.08}
                className="rounded-2xl p-6 group"
              >
                <div className="flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <motion.div
                          whileHover={{ rotate: 10, scale: 1.1 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBox}`}
                        >
                          {theme.icon}
                        </motion.div>
                        <div>
                          <p className={`text-[11px] font-semibold uppercase tracking-wider ${theme.label}`}>
                            {skill.category}
                          </p>
                          <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                            {skill.name}
                          </h3>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Colorful Animated Bottom Bar */}
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: '25%' }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + idx * 0.08, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${theme.bar} opacity-85 group-hover:opacity-100 transition-opacity`}
                    />
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
