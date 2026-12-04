import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-white dark:bg-[#060a17] bg-subtle-grid"
    >
      {/* Subtle Animated Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full bg-violet-600/15 dark:bg-violet-600/20 blur-[110px] animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-600/10 dark:bg-violet-500/15 border border-violet-500/25 text-violet-700 dark:text-violet-300 text-xs font-semibold tracking-wide"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open to Internships & Software / Security Roles</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="text-accent-gradient">{personal.name}</span>
              </h1>
              <p className="text-lg sm:text-xl font-display font-medium text-slate-700 dark:text-slate-200">
                {personal.title}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2"
            >
              {personal.headlineRoles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300/70 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-medium"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-3 max-w-2xl mx-auto lg:mx-0"
            >
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {personal.shortIntro}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong className="text-slate-700 dark:text-slate-200 font-semibold">
                  Career Focus:
                </strong>{' '}
                {personal.careerGoals}
              </p>
            </motion.div>

            {/* Two Prominent Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-lg shadow-violet-600/25 hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-violet-400 dark:hover:border-violet-400/60 font-semibold text-sm shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <FileText className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>View My Resume</span>
              </a>
            </motion.div>

            {/* Quick Socials & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-500 dark:text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-violet-500" />
                {personal.location}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Send email"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Real Uploaded Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[360px]">
              {/* Soft Decorative Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 via-indigo-500/20 to-purple-500/30 blur-2xl opacity-75"
              />

              {/* Glass Frame */}
              <div className="relative rounded-[1.75rem] p-2.5 bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/70 shadow-2xl backdrop-blur-md">
                <div className="relative rounded-[1.35rem] overflow-hidden aspect-[4/4.5] bg-slate-100 dark:bg-slate-800">
                  <img
                    src={personal.photoUrl}
                    alt={`${personal.name} — Professional Portrait`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent pointer-events-none" />
                </div>

                {/* Floating Credential Badge */}
                <div className="animate-float-slow absolute -bottom-4 left-4 right-4 px-4 py-3 rounded-2xl bg-white/95 dark:bg-[#0d1428]/95 border border-slate-200 dark:border-slate-700/80 shadow-xl backdrop-blur-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-violet-600/15 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        B.Tech. Cyber Security
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        AITR Indore • 2024–2028
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 text-[10px] font-semibold">
                    8 Certs
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
