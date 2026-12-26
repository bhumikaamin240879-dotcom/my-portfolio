import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  Hash,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type CertificateCategory,
  type CertificateItem,
} from '../data/portfolioData';
import { SectionHeading, TiltCard, type CardAccent } from './MotionPrimitives';

interface CertificationsProps {
  externalSelectedCertId?: string | null;
  onClearExternalCert?: () => void;
}

const CATEGORIES: Array<'All' | CertificateCategory> = [
  'All',
  'Internship',
  'Cyber Security',
  'Cloud & AI',
  'Programming',
  'Competitions & Hackathons',
];

export default function Certifications({
  externalSelectedCertId,
  onClearExternalCert,
}: CertificationsProps) {
  const { certifications } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (externalSelectedCertId) {
      const match = certifications.find((c) => c.id === externalSelectedCertId);
      if (match) setSelectedCert(match);
    }
  }, [externalSelectedCertId, certifications]);

  const closeModal = () => {
    setSelectedCert(null);
    onClearExternalCert?.();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  });

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === activeCategory);
  }, [activeCategory, certifications]);

  return (
    <section
      id="certifications"
      className="py-24 relative bg-slate-50/55 dark:bg-[#090f20]/55 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Verified Credentials"
          titlePrefix="Certifications"
          titleHighlight="Gallery"
          subtitle={`${certifications.length} uploaded certificates across internship training, cyber security, cloud & AI, programming, and campus contests.`}
          className="mb-10"
        />

        {/* Animated Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count =
              category === 'All'
                ? certifications.length
                : certifications.filter((c) => c.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-violet-400/50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeCertCategory"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 shadow-md shadow-fuchsia-500/25"
                  />
                )}
                <span className="relative z-10">
                  {category}{' '}
                  <span className={`ml-1 ${active ? 'text-violet-200' : 'text-slate-400'}`}>
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCerts.map((cert, idx) => {
            const certAccents: Record<CertificateCategory, CardAccent> = {
              Internship: 'emerald',
              'Cyber Security': 'cyan',
              'Cloud & AI': 'amber',
              Programming: 'indigo',
              'Competitions & Hackathons': 'pink',
            };
            const badgeColors: Record<CertificateCategory, string> = {
              Internship: 'bg-emerald-600/90 text-white',
              'Cyber Security': 'bg-sky-600/90 text-white',
              'Cloud & AI': 'bg-amber-500/95 text-white',
              Programming: 'bg-indigo-600/90 text-white',
              'Competitions & Hackathons': 'bg-pink-600/90 text-white',
            };
            return (
            <TiltCard
              key={cert.id}
              accent={certAccents[cert.category]}
              delay={idx * 0.04}
              className="rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="flex flex-col justify-between h-full">
              <div>
                {/* Small Certificate Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview ${cert.title}`}
                  className="relative w-full aspect-[16/11] bg-slate-200 dark:bg-slate-900 overflow-hidden border-b border-slate-200/80 dark:border-slate-800 block cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-[11px] font-semibold shadow-lg inline-flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-violet-600" />
                      Quick Preview
                    </span>
                  </div>
                  <span className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full backdrop-blur-sm text-[10px] font-semibold shadow-sm ${badgeColors[cert.category]}`}>
                    {cert.category}
                  </span>
                </button>

                {/* Certificate Metadata */}
                <div className="p-5 space-y-2.5">
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-medium text-violet-600 dark:text-violet-300 line-clamp-2">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCert(cert)}
                  className="shine-on-hover w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600/10 dark:bg-violet-500/15 hover:bg-violet-600 text-violet-700 dark:text-violet-200 hover:text-white border border-violet-500/25 hover:border-violet-600 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </motion.button>
              </div>
              </div>
            </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Full Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeModal}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0d1428] border border-slate-200 dark:border-slate-700/80 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 px-5 sm:px-6 py-4 bg-white/95 dark:bg-[#0d1428]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {selectedCert.category}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selectedCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Original</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-500/15 hover:text-red-500 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Full Certificate Image */}
              <div className="p-4 sm:p-6 bg-slate-100 dark:bg-[#060a17] flex items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[64vh] w-auto rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 object-contain"
                />
              </div>

              {/* Footer Details */}
              <div className="p-5 sm:p-6 space-y-3 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Issued by: <span className="text-violet-600 dark:text-violet-300">{selectedCert.issuer}</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedCert.date}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedCert.details}
                </p>

                {selectedCert.credentialId && (
                  <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 break-all">
                    <Hash className="w-3 h-3 text-violet-500 shrink-0" />
                    <span>Credential ID: {selectedCert.credentialId}</span>
                  </p>
                )}

                <div className="pt-2 flex items-center justify-between sm:justify-end gap-3">
                  <a
                    href={selectedCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Original</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close Preview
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
