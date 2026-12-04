import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileEdit,
  Layers,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

function ProjectVisualPreview({
  kind,
  large = false,
}: {
  kind: ProjectItem['previewKind'];
  large?: boolean;
}) {
  const heightClass = large ? 'h-56 sm:h-64' : 'h-48';

  if (kind === 'fixigo') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#091229] via-[#131a3a] to-[#1d1238] p-4 flex flex-col justify-between overflow-hidden select-none`}
      >
        <div className="flex items-center justify-between text-[10px] text-slate-300 border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5 font-display font-semibold tracking-wider text-violet-300">
            <Wrench className="w-3 h-3 text-violet-400" />
            FIXIGO PLATFORM
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-semibold">
            5th Sem • Ongoing
          </span>
        </div>

        <div className="my-auto flex items-center justify-center">
          <div className="w-full rounded-xl bg-white/8 border border-violet-400/25 p-3.5 flex items-center gap-3.5 backdrop-blur-sm">
            <div className="w-11 h-11 rounded-xl bg-violet-500/20 border border-violet-400/35 flex items-center justify-center text-violet-300 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Verified Home Service Professionals
              </p>
              <p className="text-[10px] text-slate-300 leading-snug">
                Smart, secure &amp; cost-effective personal service platform
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-300/80">
          <span>Role: Cyber Security</span>
          <span className="text-violet-300 font-medium">Minor Project</span>
        </div>
      </div>
    );
  }

  if (kind === 'brute-force') {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-br from-[#0d1629] via-[#1a1333] to-[#240e27] p-4 flex flex-col justify-between overflow-hidden select-none`}
      >
        <div className="flex items-center justify-between text-[10px] text-slate-300 border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5 font-display font-semibold tracking-wider text-rose-300">
            <Lock className="w-3 h-3 text-rose-400" />
            BRUTE FORCE SIMULATOR
          </div>
          <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 text-[9px] font-semibold">
            4th Sem
          </span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-2.5">
          <div className="rounded-xl bg-white/8 border border-rose-400/30 p-3 flex items-center gap-3 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/35 flex items-center justify-center text-rose-300 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Failed Attempt Monitor (5/5 Trigger)
              </p>
              <p className="text-[10px] text-slate-300 leading-snug">
                Tracks failed logins &amp; sends automated SMTP Security Alert emails
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-300/80">
          <span>Python • Flask • Flask-Mail</span>
          <span className="text-rose-300 font-medium">Auth Security Demo</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} bg-gradient-to-br from-[#120428] via-[#1b083b] to-[#08122b] p-4 flex flex-col justify-between overflow-hidden select-none`}
    >
      <div className="flex items-center justify-between text-[10px] text-violet-200/80 border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5 font-display font-semibold tracking-wider text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          MY NOTES APP
        </div>
        <span className="px-2 py-0.5 rounded bg-white/10 text-[9px] text-violet-200">
          3rd Sem
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
        <div className="rounded-xl bg-white/10 border border-pink-400/35 p-2.5 space-y-1.5 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-cyan-300">
            <FileEdit className="w-3 h-3" />
            <span>Personal Note</span>
          </div>
          <div className="h-1.5 w-4/5 rounded bg-white/25" />
          <div className="h-1.5 w-3/5 rounded bg-white/15" />
          <span className="inline-block text-[9px] px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300">
            Custom Font &amp; Link
          </span>
        </div>

        <div className="rounded-xl bg-white/10 border border-cyan-400/35 p-2.5 space-y-1.5 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-300">
            <Bell className="w-3 h-3" />
            <span>Task Reminder</span>
          </div>
          <div className="h-1.5 w-3/4 rounded bg-white/25" />
          <div className="h-1.5 w-2/3 rounded bg-white/15" />
          <span className="inline-block text-[9px] px-1.5 py-0.5 rounded bg-violet-400/25 text-violet-200">
            Web Audio Alert
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-300/80">
        <span>HTML • CSS • LocalStorage</span>
        <span className="text-cyan-300 font-medium">Notes + Reminders</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-24 relative bg-slate-50/70 dark:bg-[#090f20] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Academic &amp; Personal Builds
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            My <span className="text-accent-gradient">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Projects developed across my 3rd, 4th, and 5th semesters in Cyber Security, Python, and Web apps.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
                  <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                    <ProjectVisualPreview kind={project.previewKind} />
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                        {project.title}
                      </h3>
                      <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-violet-600/10 dark:bg-violet-500/15 border border-violet-500/20 text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                        {project.semester}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Features
                    </p>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {project.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 text-[11px] font-medium text-slate-700 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-all shadow-sm shadow-violet-600/20 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-violet-500/30 text-violet-700 dark:text-violet-300 hover:bg-violet-500/10 text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0d1428] border border-slate-200 dark:border-slate-700/80 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <ProjectVisualPreview kind={selectedProject.previewKind} large />

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id="project-modal-title"
                      className="text-2xl font-bold text-slate-900 dark:text-white"
                    >
                      {selectedProject.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-violet-600/10 dark:bg-violet-500/15 border border-violet-500/25 text-xs font-medium text-violet-700 dark:text-violet-300">
                      {selectedProject.semester}
                    </span>
                    {selectedProject.role && (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                        Role: {selectedProject.role}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
                    {selectedProject.tagline}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Overview
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Technologies</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>View GitHub Repository</span>
                      </a>
                    )}
                    {!selectedProject.githubUrl && (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Ongoing 5th semester minor project.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
