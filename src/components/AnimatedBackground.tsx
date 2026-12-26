import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulseOffset: number;
  rgb: string;
}

const NODE_COLORS = [
  '124, 58, 237', // violet
  '14, 165, 233', // sky/cyan
  '236, 72, 153', // pink
  '16, 185, 129', // emerald
  '245, 158, 11', // amber
];

const FLOATING_GLYPHS = [
  {
    text: '{ }',
    top: '12%',
    left: '5%',
    duration: 14,
    delay: 0,
    style: 'border-violet-300/60 bg-violet-100/75 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  {
    text: '</>',
    top: '23%',
    right: '6%',
    duration: 17,
    delay: 1.2,
    style: 'border-sky-300/60 bg-sky-100/75 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  {
    text: 'def()',
    top: '48%',
    left: '4%',
    duration: 15,
    delay: 0.6,
    style: 'border-amber-300/60 bg-amber-100/75 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  {
    text: '0xFF',
    top: '65%',
    right: '5%',
    duration: 18,
    delay: 1.8,
    style: 'border-pink-300/60 bg-pink-100/75 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  },
  {
    text: 'SHA-256',
    top: '82%',
    left: '9%',
    duration: 16,
    delay: 0.9,
    style: 'border-emerald-300/60 bg-emerald-100/75 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    text: 'O(log n)',
    top: '38%',
    right: '11%',
    duration: 19,
    delay: 2.1,
    style: 'border-indigo-300/60 bg-indigo-100/75 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
];

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const mouse = { x: -9999, y: -9999 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    let particles: NodeParticle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = window.innerWidth < 768 ? 28 : 54;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.58,
        vy: (Math.random() - 0.5) * 0.58,
        r: Math.random() * 2.2 + 1.6,
        pulseOffset: Math.random() * Math.PI * 2,
        rgb: NODE_COLORS[idx % NODE_COLORS.length],
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const draw = () => {
      tick += 0.028;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const maxLinkDist = 155;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 175 && mDist > 0) {
          const lineAlpha = (1 - mDist / 175) * (isDark ? 0.45 : 0.34);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${p.rgb}, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          if (mDist < 95) {
            p.x += (mdx / mDist) * 0.55;
            p.y += (mdy / mDist) * 0.55;
          }
        }

        const pulse = 0.78 + 0.22 * Math.sin(tick + p.pulseOffset);
        const dotAlpha = (isDark ? 0.65 : 0.48) * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb}, ${dotAlpha.toFixed(3)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.28 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${p.rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Bright Multi-Color Drifting Pastel Aurora Orbs */}
      <motion.div
        animate={{
          x: [0, 65, -35, 0],
          y: [0, -50, 35, 0],
          scale: [1, 1.14, 0.96, 1],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-pink-400/28 via-violet-400/25 to-indigo-400/20 dark:from-pink-600/20 dark:to-violet-600/20 blur-[110px]"
      />

      <motion.div
        animate={{
          x: [0, -75, 40, 0],
          y: [0, 55, -35, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-28 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-cyan-400/28 via-sky-400/24 to-emerald-300/20 dark:from-cyan-600/20 dark:to-indigo-600/20 blur-[115px]"
      />

      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -40, 30, 0],
          scale: [0.96, 1.12, 1, 0.96],
        }}
        transition={{ duration: 23, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-36 left-1/4 w-[480px] h-[480px] rounded-full bg-gradient-to-r from-amber-300/24 via-rose-300/24 to-violet-400/22 dark:from-amber-600/15 dark:to-purple-600/18 blur-[115px]"
      />

      {/* Interactive Colorful Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Colorful Floating CS & Cyber Security Glyphs */}
      {FLOATING_GLYPHS.map((glyph, idx) => (
        <motion.span
          key={glyph.text}
          style={{
            top: glyph.top,
            left: glyph.left,
            right: glyph.right,
          }}
          animate={{
            y: [0, -18, 8, 0],
            x: [0, idx % 2 === 0 ? 12 : -12, 0],
            rotate: [0, idx % 2 === 0 ? 6 : -6, 0],
            opacity: [0.55, 0.85, 0.55],
          }}
          transition={{
            duration: glyph.duration,
            delay: glyph.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`hidden md:block absolute font-mono text-xs font-semibold tracking-wider px-2.5 py-1 rounded-lg border shadow-xs backdrop-blur-[2px] select-none ${glyph.style}`}
        >
          {glyph.text}
        </motion.span>
      ))}
    </div>
  );
}
