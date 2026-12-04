import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, ExternalLink, Trophy } from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolioData';

interface ExperienceProps {
  onViewCertificate?: (certificateId: string) => void;
}

const TYPE_STYLES: Record<
  ExperienceItem['type'],
  { icon: React.ReactNode; badge: string }
> = {
  Internship: {
    icon: <Briefcase className="w-5 h-5" />,
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
  Competition: {
    icon: <Trophy className="w-5 h-5" />,
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
  },
  Hackathon: {
    icon: <Code2 className="w-5 h-5" />,
    badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25',
  },
  'Co-Curricular': {
    icon: <Award className="w-5 h-5" />,
    badge: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  },
};

export default function Experience({ onViewCertificate }: ExperienceProps) {
  const { experiences } = portfolioData;

  if (!experiences.length) return null;

  return (
    <section
      id="experience"
      className="py-24 relative bg-white dark:bg-[#060a17] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Experience & Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Internship & <span className="text-accent-gradient">Achievements</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Verified internship experience, coding competitions, hackathons, and co-curricular activities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((item, idx) => {
            const style = TYPE_STYLES[item.type];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-600/12 dark:bg-violet-500/15 border border-violet-500/20 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                        {style.icon}
                      </div>
                      <div>
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-wider mb-1 ${style.badge}`}
                        >
                          {item.type}
                        </span>
                        <h3 className="font-semibold text-base text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-violet-700 dark:text-violet-300">
                      {item.organization}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                      {item.durationOrDate}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.certificateId && onViewCertificate && (
                  <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onViewCertificate(item.certificateId!)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-300 hover:text-violet-500 transition-colors cursor-pointer"
                    >
                      <span>View Verified Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
