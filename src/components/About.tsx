import { motion } from 'framer-motion';
import { Terminal, Shield, Cloud, BookOpen, Sparkles, Music, Palette } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FOCUS_AREAS = [
  {
    icon: Shield,
    title: 'Cyber Security',
    desc: 'Deeply interested in securing environments, understanding cryptography, and educational simulations of attacks.',
    color: 'text-brand-blue bg-brand-blue/5 border-brand-blue/10',
  },
  {
    icon: Terminal,
    title: 'Python Scripting',
    desc: 'Designing utilities, custom application backends, and simple operating system shell tools using C and Python.',
    color: 'text-brand-cyan bg-brand-cyan/5 border-brand-cyan/10',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    desc: 'Learning key infrastructure services, virtualization, database models, and cloud security frameworks.',
    color: 'text-brand-purple bg-brand-purple/5 border-brand-purple/10',
  },
];

export default function About() {
  const { aboutText, strengths, hobbies } = portfolioData.personalInfo;

  return (
    <section id="about" className="py-24 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-slate-900"
          >
            About <span className="gradient-text gradient-blue-purple font-display">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Story & Callouts */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold font-display text-slate-900">
              Passionate about building software, securing networks, and cloud learning.
            </h3>
            
            <div className="space-y-4 text-slate-600 leading-relaxed font-sans text-sm sm:text-base">
              {aboutText.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Strengths & Hobbies block */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="premium-card p-5 space-y-3">
                <div className="flex items-center gap-2 text-brand-blue">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-800">Strengths</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 font-medium list-disc list-inside pl-1">
                  {strengths.map((str, idx) => (
                    <li key={idx}>{str}</li>
                  ))}
                </ul>
              </div>

              <div className="premium-card p-5 space-y-3">
                <div className="flex items-center gap-2 text-brand-purple">
                  <BookOpen className="w-5 h-5" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-800">Hobbies</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {hobbies.includes('Listening to music') && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold">
                      <Music className="w-3.5 h-3.5" /> Music
                    </span>
                  )}
                  {hobbies.includes('Drawing') && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-50 border border-pink-100 text-pink-700 text-xs font-semibold">
                      <Palette className="w-3.5 h-3.5" /> Drawing
                    </span>
                  )}
                  {hobbies.map((h, i) => {
                    if (h !== 'Listening to music' && h !== 'Drawing') {
                      return (
                        <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-700 text-xs font-semibold">
                          {h}
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Core Focus Cards */}
          <div className="lg:col-span-5 space-y-6">
            {FOCUS_AREAS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="premium-card p-6 flex gap-4 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display font-bold text-base text-slate-900 group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
