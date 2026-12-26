import { motion } from 'framer-motion';
import { Download, ExternalLink, FileCheck2, FileText } from 'lucide-react';
import { SectionHeading } from './MotionPrimitives';
import { portfolioData } from '../data/portfolioData';

export default function Resume() {
  const { personal, education } = portfolioData;

  return (
    <section
      id="resume"
      className="py-24 relative bg-white/50 dark:bg-[#060a17]/50 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          titlePrefix="My"
          titleHighlight="Resume"
          subtitle="View my official uploaded PDF resume in a new tab, download a copy, or inspect the live preview below."
        />

        {/* Action Card + Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative glass-card rounded-3xl overflow-hidden max-w-5xl mx-auto"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-500"
          />
          {/* Top Action Bar */}
          <div className="p-6 sm:p-8 border-b border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/70 dark:bg-slate-900/50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-600/15 border border-violet-500/25 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {personal.name} — Official Resume (PDF)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {education[0].degree} • {education[0].institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="shine-on-hover inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:brightness-110 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-fuchsia-500/25 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Resume</span>
              </motion.a>

              <motion.a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold transition-all"
              >
                <Download className="w-4 h-4 text-violet-600 dark:text-violet-300" />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </div>

          {/* Embedded PDF Preview */}
          <div className="p-4 sm:p-6 bg-slate-100 dark:bg-[#050814]">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <iframe
                src={`${personal.resumeUrl}#toolbar=1&navpanes=0&view=FitH`}
                title="Bhumika Amin Resume PDF Preview"
                className="w-full h-[540px] sm:h-[680px]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 px-1">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-emerald-500" />
                If your browser restricts embedded PDF previews, click &ldquo;View Resume&rdquo; above to open the PDF in a new tab.
              </span>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-violet-600 dark:text-violet-300 hover:underline"
              >
                Open PDF in New Tab →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
