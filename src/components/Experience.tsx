import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, ExternalLink, Trophy } from 'lucide-react';
import { SectionHeading, TiltCard, type CardAccent } from './MotionPrimitives';
import { portfolioData, type ExperienceItem } from '../data/portfolioData';

interface ExperienceProps {
  onViewCertificate?: (certificateId: string) => void;
}

const TYPE_STYLES: Record<
  ExperienceItem['type'],
  { icon: React.ReactNode; badge: string; accent: CardAccent; iconBox: string }
> = {
  Internship: {
    icon: <Briefcase className="w-5 h-5" />,
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25',
    accent: 'emerald',
    iconBox: 'bg-emerald-100 border-emerald-200 text-emerald-600 dark:bg-emerald-500/20 dark:border-emerald-500/30 dark:text-emerald-300',
  },
  Competition: {
    icon: <Trophy className="w-5 h-5" />,
    badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
    accent: 'amber',
    iconBox: 'bg-amber-100 border-amber-200 text-amber-600 dark:bg-amber-500/20 dark:border-amber-500/30 dark:text-amber-300',
  },
  Hackathon: {
    icon: <Code2 className="w-5 h-5" />,
    badge: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-500/15 dark:text-pink-300 dark:border-pink-500/25',
    accent: 'pink',
    iconBox: 'bg-pink-100 border-pink-200 text-pink-600 dark:bg-pink-500/20 dark:border-pink-500/30 dark:text-pink-300',
  },
  'Co-Curricular': {
    icon: <Award className="w-5 h-5" />,
    badge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/25',
    accent: 'cyan',
    iconBox: 'bg-sky-100 border-sky-200 text-sky-600 dark:bg-sky-500/20 dark:border-sky-500/30 dark:text-sky-300',
  },
};

export default function Experience({ onViewCertificate }: ExperienceProps) {
  const { experiences } = portfolioData;

  if (!experiences.length) return null;

  return (
    <section
      id="experience"
      className="py-24 relative bg-white/50 dark:bg-[#060a17]/50 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience & Milestones"
          titlePrefix="Internship &"
          titleHighlight="Achievements"
          subtitle="Verified internship experience, coding competitions, hackathons, and co-curricular activities."
          className="mb-16"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((item, idx) => {
            const style = TYPE_STYLES[item.type];
            return (
              <TiltCard
                key={item.id}
                accent={style.accent}
                delay={idx * 0.08}
                className="rounded-2xl p-6 group"
              >
                <div className="flex flex-col justify-between h-full space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <motion.div
                          whileHover={{ rotate: 10, scale: 1.08 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBox}`}
                        >
                          {style.icon}
                        </motion.div>
                        <div>
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-wider mb-1 ${style.badge}`}
                          >
                            {item.type}
                          </span>
                          <h3 className="font-semibold text-base text-slate-900 dark:text-white leading-snug group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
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
                      <motion.button
                        type="button"
                        whileHover={{ x: 3 }}
                        onClick={() => onViewCertificate(item.certificateId!)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-300 hover:text-violet-500 transition-colors cursor-pointer"
                      >
                        <span>View Verified Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  )}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
