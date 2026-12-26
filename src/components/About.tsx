import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  Target,
} from 'lucide-react';
import { SectionHeading, TiltCard } from './MotionPrimitives';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, education, personal } = portfolioData;

  return (
    <section
      id="about"
      className="py-24 relative bg-slate-50/55 dark:bg-[#090f20]/55 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Background & Profile"
          titlePrefix="About"
          titleHighlight="Me"
          subtitle="Academic foundation, career objectives, technical focus, and continuous learning path."
          className="mb-16"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Introduction, Objective, Interests & Strengths */}
          <div className="lg:col-span-7 space-y-6">
            <TiltCard accent="cyan" delay={0.05} className="rounded-2xl p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 text-sky-600 dark:bg-sky-500/20 dark:border-sky-500/30 dark:text-sky-300 flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Personal Introduction
                  </h3>
                </div>

                <div className="space-y-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {about.introduction.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-violet-50 via-fuchsia-50 to-sky-50 dark:from-violet-950/30 dark:via-fuchsia-950/20 dark:to-sky-950/30 border border-violet-200/80 dark:border-violet-500/25 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    <Target className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                    <span>Career Objective</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {personal.careerObjective}
                  </p>
                </div>
              </div>
            </TiltCard>

            <div className="grid sm:grid-cols-2 gap-5">
              <TiltCard accent="indigo" delay={0.1} className="rounded-2xl p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-300">
                    <Cpu className="w-5 h-5" />
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                      Technical Focus
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {about.technicalSummary.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>

              <TiltCard accent="pink" delay={0.14} className="rounded-2xl p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5 text-pink-600 dark:text-pink-300">
                    <HeartHandshake className="w-5 h-5" />
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                      Strengths
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {about.strengths.map((strength) => (
                      <motion.span
                        key={strength}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 rounded-lg bg-pink-50 dark:bg-pink-500/15 border border-pink-200 dark:border-pink-500/25 text-xs font-semibold text-pink-700 dark:text-pink-200"
                      >
                        {strength}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>

              <TiltCard accent="emerald" delay={0.18} className="rounded-2xl p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-300">
                    <Compass className="w-5 h-5" />
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                      Learning Interests
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {about.learningInterests.map((interest) => (
                      <motion.span
                        key={interest}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/25 text-xs font-semibold text-emerald-700 dark:text-emerald-200"
                      >
                        {interest}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>

              <TiltCard accent="amber" delay={0.22} className="rounded-2xl p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-300">
                    <Languages className="w-5 h-5" />
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                      Languages &amp; Hobbies
                    </h4>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <p>
                      <strong className="text-slate-800 dark:text-slate-200">Languages:</strong>{' '}
                      {about.languages.join(', ')}
                    </p>
                    <p>
                      <strong className="text-slate-800 dark:text-slate-200">Hobbies:</strong>{' '}
                      {about.hobbies.join(', ')}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Right Column: Educational Background Timeline */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3 px-1"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Educational Background
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verified academic record
                </p>
              </div>
            </motion.div>

            <div className="relative pl-6 border-l-2 border-gradient-to-b border-pink-400/40 space-y-5">
              {education.map((edu, idx) => {
                const eduAccents = ['violet', 'cyan', 'emerald'] as const;
                const dotColors = ['bg-violet-600', 'bg-sky-500', 'bg-emerald-500'];
                return (
                <div key={idx} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-6 w-3 h-3 rounded-full ${dotColors[idx % dotColors.length]} ring-4 ring-white dark:ring-[#090f20]`}
                  />
                  <TiltCard accent={eduAccents[idx % eduAccents.length]} delay={0.08 * (idx + 1)} className="rounded-2xl p-5 sm:p-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                            {edu.degree}
                          </h4>
                          <p className="text-xs font-medium text-violet-600 dark:text-violet-300">
                            {edu.institution}
                          </p>
                        </div>
                        <span className="shrink-0 px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {edu.duration}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span>{edu.boardOrUniversity}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {edu.location}
                        </span>
                        {edu.score && (
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Score: {edu.score}
                          </span>
                        )}
                      </div>

                      <ul className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {edu.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
