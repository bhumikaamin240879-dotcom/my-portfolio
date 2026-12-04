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
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, education, personal } = portfolioData;

  return (
    <section
      id="about"
      className="py-24 relative bg-slate-50/70 dark:bg-[#090f20] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Background & Profile
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            About <span className="text-accent-gradient">Me</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Academic foundation, career objectives, technical focus, and continuous learning path.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Introduction, Objective, Interests & Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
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

              {/* Career Objective Box */}
              <div className="p-4 rounded-xl bg-violet-600/8 dark:bg-violet-500/10 border border-violet-500/20 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  <Target className="w-4 h-4" />
                  <span>Career Objective</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {personal.careerObjective}
                </p>
              </div>
            </div>

            {/* Technical Focus, Soft Skills, Learning Interests */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="glass-card rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2.5 text-violet-600 dark:text-violet-300">
                  <Cpu className="w-5 h-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                    Technical Focus
                  </h4>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {about.technicalSummary.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2.5 text-violet-600 dark:text-violet-300">
                  <HeartHandshake className="w-5 h-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                    Strengths
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="px-3 py-1.5 rounded-lg bg-violet-600/10 dark:bg-violet-500/15 border border-violet-500/20 text-xs font-semibold text-violet-700 dark:text-violet-200"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2.5 text-violet-600 dark:text-violet-300">
                  <Compass className="w-5 h-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                    Learning Interests
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.learningInterests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2.5 text-violet-600 dark:text-violet-300">
                  <Languages className="w-5 h-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                    Languages & Hobbies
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
            </div>
          </motion.div>

          {/* Right Column: Educational Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="flex items-center gap-3 px-1">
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
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-5 sm:p-6 space-y-3">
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
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
