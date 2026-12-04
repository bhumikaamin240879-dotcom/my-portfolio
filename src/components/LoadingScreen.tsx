import { AnimatePresence, motion } from 'framer-motion';
import { Shield } from 'lucide-react';

interface LoadingScreenProps {
  visible: boolean;
}

export default function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          aria-hidden={!visible}
          className="fixed inset-0 z-[200] bg-white dark:bg-[#060a17] flex flex-col items-center justify-center gap-5"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="w-16 h-16 rounded-2xl bg-violet-600/10 dark:bg-violet-600/20 border border-violet-500/30 dark:border-violet-400/40 flex items-center justify-center text-violet-600 dark:text-violet-300 shadow-[0_10px_35px_rgba(124,58,237,0.2)]"
          >
            <Shield className="w-8 h-8" />
          </motion.div>

          <div className="text-center space-y-1.5">
            <p className="font-display font-bold text-lg tracking-wider text-slate-900 dark:text-white">
              BHUMIKA AMIN
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 tracking-widest uppercase">
              Cyber Security &bull; Python Development
            </p>
          </div>

          <div className="w-44 h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="w-full h-full bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
