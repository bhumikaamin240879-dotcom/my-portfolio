import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { TiltCard, TypewriterText } from './MotionPrimitives';
import { portfolioData } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const { personal } = portfolioData;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-white/45 dark:bg-[#060a17]/45 bg-subtle-grid"
    >
      {/* Dynamic Ambient Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, -10, 0], y: [0, -18, 12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-violet-500/15 dark:bg-violet-600/20 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 15, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-indigo-500/12 dark:bg-indigo-500/18 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Staggered Intro & Interactive Elements */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            {/* Animated Status Pill */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-violet-500/12 via-pink-500/12 to-cyan-500/12 border border-violet-400/30 text-violet-700 dark:text-violet-300 text-xs font-semibold tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>3rd Year B.Tech. CSE &bull; Open to Internships</span>
              </span>
            </motion.div>

            {/* Headline + Typewriter */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="text-accent-gradient">{personal.name}</span>
              </h1>
              <div className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200 min-h-[28px] flex items-center justify-center lg:justify-start gap-2">
                <span className="text-violet-600 dark:text-violet-400 font-mono text-sm">&gt;_</span>
                <TypewriterText
                  phrases={personal.headlineRoles}
                  className="text-slate-800 dark:text-slate-100"
                />
              </div>
            </motion.div>

            {/* Animated Role Chips */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-2"
            >
              {personal.headlineRoles.map((role, idx) => {
                const chipColors = [
                  'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-700/60 dark:text-emerald-300',
                  'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-950/40 dark:border-sky-700/60 dark:text-sky-300',
                  'bg-pink-50 border-pink-200 text-pink-700 dark:bg-pink-950/40 dark:border-pink-700/60 dark:text-pink-300',
                ];
                return (
                  <motion.span
                    key={role}
                    whileHover={{ y: -2, scale: 1.04 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-default ${
                      chipColors[idx % chipColors.length]
                    }`}
                  >
                    {role}
                  </motion.span>
                );
              })}
            </motion.div>

            {/* Bio */}
            <motion.div variants={itemVariants} className="space-y-3 max-w-2xl mx-auto lg:mx-0">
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

            {/* Prominent Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <motion.button
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('projects')}
                className="shine-on-hover inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:brightness-110 text-white font-semibold text-sm shadow-lg shadow-fuchsia-500/25 transition-all cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-violet-400 dark:hover:border-violet-400/60 font-semibold text-sm shadow-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>View My Resume</span>
              </motion.a>
            </motion.div>

            {/* Location & Socials */}
            <motion.div
              variants={itemVariants}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-500 dark:text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-violet-500" />
                {personal.location}
              </span>
              <div className="flex items-center gap-3">
                <motion.a
                  whileHover={{ y: -2, rotate: -4 }}
                  whileTap={{ scale: 0.94 }}
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2, rotate: 4 }}
                  whileTap={{ scale: 0.94 }}
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2, rotate: -4 }}
                  whileTap={{ scale: 0.94 }}
                  href={`mailto:${personal.email}`}
                  aria-label="Send email"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-400/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Orbiting Creative Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[360px]">
              {/* Rotating Colorful Dashed Orbital Ring */}
              <div
                aria-hidden="true"
                className="animate-orbit-slow pointer-events-none absolute -inset-5 rounded-[2.25rem] border-2 border-dashed border-pink-400/45 dark:border-pink-400/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-pink-500/30 via-violet-500/25 to-cyan-400/30 blur-2xl opacity-85"
              />

              {/* Floating Colorful Tech Mini-Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -left-5 z-20 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-900 border border-amber-300/80 dark:border-amber-500/40 shadow-lg text-xs font-semibold text-amber-800 dark:text-amber-200"
              >
                <Terminal className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Python</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:flex absolute top-10 -right-6 z-20 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-slate-900 border border-emerald-300/80 dark:border-emerald-500/40 shadow-lg text-xs font-semibold text-emerald-800 dark:text-emerald-200"
              >
                <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Cyber Security</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="hidden sm:flex absolute bottom-16 -left-6 z-20 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900 border border-sky-300/80 dark:border-sky-500/40 shadow-lg text-xs font-semibold text-sky-800 dark:text-sky-200"
              >
                <Code2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>C/C++ &bull; DSA</span>
              </motion.div>

              {/* Portrait Frame */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="relative rounded-[1.75rem] p-2.5 bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-slate-700/70 shadow-2xl backdrop-blur-md"
              >
                <div className="relative rounded-[1.35rem] overflow-hidden aspect-[4/4.5] bg-slate-100 dark:bg-slate-800">
                  <img
                    src={personal.photoUrl}
                    alt={`${personal.name} — Professional Portrait`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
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
                        AITR Indore &bull; 3rd Year (2024–2028)
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 text-[10px] font-semibold">
                    8 Certs
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Student Snapshot Animated Colorful Mini-Cards */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <GraduationCap className="w-4 h-4" />,
              value: '3rd Year',
              label: 'B.Tech. CSE (Cyber Security)',
              target: 'about',
              accent: 'violet' as const,
              iconClass: 'bg-violet-100 text-violet-600 border-violet-200 dark:bg-violet-500/20 dark:text-violet-300 dark:border-violet-500/30',
            },
            {
              icon: <FolderGit2 className="w-4 h-4" />,
              value: '3 Projects',
              label: '3rd, 4th & 5th Semester Builds',
              target: 'projects',
              accent: 'cyan' as const,
              iconClass: 'bg-sky-100 text-sky-600 border-sky-200 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/30',
            },
            {
              icon: <Award className="w-4 h-4" />,
              value: '8 Certs',
              label: 'Fortinet, Google Cloud & Python',
              target: 'certifications',
              accent: 'pink' as const,
              iconClass: 'bg-pink-100 text-pink-600 border-pink-200 dark:bg-pink-500/20 dark:text-pink-300 dark:border-pink-500/30',
            },
            {
              icon: <Briefcase className="w-4 h-4" />,
              value: 'IIT Ropar',
              label: 'ANNAM.AI 2.5-Mo Internship',
              target: 'experience',
              accent: 'emerald' as const,
              iconClass: 'bg-emerald-100 text-emerald-600 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30',
            },
          ].map((stat, idx) => (
            <TiltCard
              key={stat.value}
              accent={stat.accent}
              delay={0.25 + idx * 0.06}
              className="rounded-2xl p-4 cursor-pointer group"
            >
              <button
                type="button"
                onClick={() => scrollToSection(stat.target)}
                className="w-full text-left flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${stat.iconClass}`}
                >
                  {stat.icon}
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {stat.label}
                  </p>
                </div>
              </button>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.9, duration: 0.5 },
          y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="mt-8 mx-auto inline-flex flex-col items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer relative z-10"
      >
        <span>Explore Portfolio</span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
