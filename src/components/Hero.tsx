import { motion } from 'framer-motion';
import { Download, FolderGit2, Mail, ShieldCheck, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { name, titles, bio, resumeUrl } = portfolioData.personalInfo;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden light-grid">
      {/* Decorative Light Theme Orbs */}
      <div className="orb-cyan top-1/4 left-10 animate-pulse-slow" />
      <div className="orb-purple bottom-1/4 right-10" />
      <div className="orb-orange top-1/3 right-1/3" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        {/* Left Content (Text) */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-blue/15 bg-brand-blue/5 text-brand-blue text-xs font-bold tracking-wider uppercase font-display"
          >
            <ShieldCheck className="w-4 h-4 text-brand-blue" />
            Computer Science Student
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900"
            >
              Hi, I'm <span className="gradient-text gradient-blue-purple font-display">{name}</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap justify-center lg:justify-start items-center gap-2"
            >
              {titles.map((title, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold uppercase tracking-wider"
                >
                  {title}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            {bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href={resumeUrl}
              download="Bhumika_Amin_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold font-display tracking-wider text-xs uppercase flex items-center gap-2 shadow-[0_4px_20px_rgba(37,99,235,0.25)] hover:shadow-[0_4px_25px_rgba(37,99,235,0.4)] transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold font-display tracking-wider text-xs uppercase flex items-center gap-2 transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <FolderGit2 className="w-4 h-4 text-slate-500" />
              View Projects
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 hover:bg-brand-cyan/10 text-brand-cyan font-bold font-display tracking-wider text-xs uppercase flex items-center gap-2 transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </button>
          </motion.div>

          {/* Quick Academic Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-200 max-w-md mx-auto lg:mx-0 text-slate-600"
          >
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900">2028</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Graduation</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900">4</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Real Projects</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900">AITR</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Institute</div>
            </div>
          </motion.div>
        </div>

        {/* Right Column (Avatar/Illustration) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 flex justify-center relative w-full max-w-[280px] sm:max-w-[360px]"
        >
          {/* Subtle color rings background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 rounded-full filter blur-[40px] opacity-60 animate-pulse-slow" />
          
          <div className="relative p-2.5 rounded-full border border-slate-200/80 bg-white/95 shadow-xl overflow-hidden aspect-square w-full">
            <div className="absolute inset-0 border border-dashed border-brand-blue/20 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-4 border border-brand-purple/15 rounded-full animate-[spin_35s_linear_infinite_reverse]" />
            
            <div className="rounded-full w-full h-full bg-gradient-to-tr from-brand-blue/10 via-brand-purple/5 to-brand-cyan/10 flex items-center justify-center border border-slate-200/50 hover:scale-102 transition-all duration-500">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-wider font-display bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange bg-clip-text text-transparent">
                BA
              </span>
            </div>
            
            {/* Soft decorative floating icons */}
            <div className="absolute top-6 right-6 p-2.5 bg-white border border-slate-100 rounded-xl shadow-md flex items-center justify-center animate-bounce">
              <ShieldCheck className="w-5 h-5 text-brand-blue" />
            </div>
            
            <div className="absolute bottom-6 left-6 p-2.5 bg-white border border-slate-100 rounded-xl shadow-md flex items-center justify-center animate-bounce [animation-delay:1.8s]">
              <Terminal className="w-5 h-5 text-brand-cyan" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
