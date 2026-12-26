import { AnimatePresence, motion } from 'framer-motion';
import { Shield, Terminal } from 'lucide-react';

interface LoadingScreenProps {
  visible: boolean;
}

export default function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          aria-hidden={!visible}
          className="fixed inset-0 z-[200] bg-white dark:bg-[#060a17] flex flex-col items-center justify-center gap-5 px-4"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-3 rounded-3xl border border-dashed border-violet-500/40"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 flex items-center justify-center text-white shadow-[0_12px_35px_rgba(236,72,153,0.28)]"
            >
              <Shield className="w-8 h-8" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="text-center space-y-2"
          >
            <p className="font-display font-bold text-lg tracking-wider text-slate-900 dark:text-white">
              BHUMIKA AMIN
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-violet-600 dark:text-violet-300">
              <Terminal className="w-3 h-3" />
              <span>loading portfolio_v3.py</span>
              <span className="inline-block w-1.5 h-3 bg-violet-500 animate-cursor-blink" />
            </div>
          </motion.div>

          <div className="w-48 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="w-full h-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
