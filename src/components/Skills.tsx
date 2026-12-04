import { motion } from 'framer-motion';
import { Binary, Boxes, Code2, ShieldCheck, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SKILL_ICONS: Record<string, React.ReactNode> = {
  cpp: <Code2 className="w-5 h-5" />,
  python: <Terminal className="w-5 h-5" />,
  'cyber-security': <ShieldCheck className="w-5 h-5" />,
  dsa: <Binary className="w-5 h-5" />,
  oops: <Boxes className="w-5 h-5" />,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="py-24 relative bg-white dark:bg-[#060a17] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Technical <span className="text-accent-gradient">Skills</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Core programming and cyber security skills I focus on across academics and projects.
          </p>
        </div>

        {/* Exact 5 Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-violet-600/10 dark:bg-violet-500/15 border border-violet-500/20 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                  {SKILL_ICONS[skill.id] ?? <Code2 className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {skill.category}
                  </p>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
