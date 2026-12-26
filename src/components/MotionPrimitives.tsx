import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export type CardAccent = 'violet' | 'cyan' | 'pink' | 'emerald' | 'amber' | 'indigo';

const ACCENT_STYLES: Record<
  CardAccent,
  { bar: string; orb: string; spotlightRgb: string; hoverBorder: string }
> = {
  violet: {
    bar: 'from-violet-600 via-purple-500 to-fuchsia-500',
    orb: 'bg-violet-400/25',
    spotlightRgb: '124, 58, 237',
    hoverBorder: 'hover:border-violet-400/70',
  },
  cyan: {
    bar: 'from-cyan-500 via-sky-500 to-blue-500',
    orb: 'bg-cyan-400/25',
    spotlightRgb: '14, 165, 233',
    hoverBorder: 'hover:border-sky-400/70',
  },
  pink: {
    bar: 'from-pink-500 via-rose-500 to-fuchsia-500',
    orb: 'bg-pink-400/25',
    spotlightRgb: '236, 72, 153',
    hoverBorder: 'hover:border-pink-400/70',
  },
  emerald: {
    bar: 'from-emerald-500 via-teal-500 to-cyan-500',
    orb: 'bg-emerald-400/25',
    spotlightRgb: '16, 185, 129',
    hoverBorder: 'hover:border-emerald-400/70',
  },
  amber: {
    bar: 'from-amber-500 via-orange-500 to-rose-500',
    orb: 'bg-amber-400/25',
    spotlightRgb: '245, 158, 11',
    hoverBorder: 'hover:border-amber-400/70',
  },
  indigo: {
    bar: 'from-indigo-600 via-blue-500 to-violet-500',
    orb: 'bg-indigo-400/25',
    spotlightRgb: '99, 102, 241',
    hoverBorder: 'hover:border-indigo-400/70',
  },
};

interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  className = 'mb-14',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mx-auto text-center space-y-3 ${className}`}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-violet-500/12 via-pink-500/12 to-sky-500/12 border border-violet-400/30 text-[11px] font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 animate-pulse" />
        {eyebrow}
      </motion.span>

      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
        {titlePrefix} <span className="text-accent-gradient">{titleHighlight}</span>
      </h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-500 origin-center"
      />

      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 pt-1">
        {subtitle}
      </p>
    </motion.div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  showTopAccent?: boolean;
  accent?: CardAccent;
}

export function TiltCard({
  children,
  className = '',
  delay = 0,
  showTopAccent = true,
  accent = 'violet',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const [hovered, setHovered] = useState(false);

  const palette = ACCENT_STYLES[accent];
  const spotlight = useMotionTemplate`radial-gradient(310px circle at ${mouseX}px ${mouseY}px, rgba(${palette.spotlightRgb}, 0.18), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -5);
    rotateY.set(((x - centerX) / centerX) * 5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative glass-card overflow-hidden ${palette.hoverBorder} ${className}`}
    >
      {/* Animated Top Colorful Accent Bar */}
      {showTopAccent && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${palette.bar} transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-70'
          }`}
        />
      )}

      {/* Soft Colorful Corner Glow */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full ${palette.orb} blur-2xl transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-60'
        }`}
      />

      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          background: spotlight,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

interface TypewriterTextProps {
  phrases: string[];
  className?: string;
}

export function TypewriterText({ phrases, className = '' }: TypewriterTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;
    const currentPhrase = phrases[phraseIndex % phrases.length];

    let timeoutMs = isDeleting ? 38 : 68;
    if (!isDeleting && displayText === currentPhrase) {
      timeoutMs = 1750;
    } else if (isDeleting && displayText === '') {
      timeoutMs = 260;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else if (isDeleting) {
        setDisplayText(currentPhrase.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1));
      }
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases]);

  return (
    <span className={`inline-flex items-center font-mono ${className}`}>
      <span>{displayText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block w-[2px] h-[1.1em] bg-gradient-to-b from-pink-500 to-violet-600 animate-cursor-blink"
      />
    </span>
  );
}
