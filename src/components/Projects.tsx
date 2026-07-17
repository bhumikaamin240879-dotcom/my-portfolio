import { motion } from 'framer-motion';
import { Terminal, Lock, FolderHeart, Globe, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const getProjectIcon = (id: string) => {
  switch (id) {
    case 'my-notes':
      return <FolderHeart className="w-10 h-10 text-brand-purple" />;
    case 'bashbox':
      return <Terminal className="w-10 h-10 text-brand-cyan" />;
    case 'brute-force':
      return <Lock className="w-10 h-10 text-brand-orange" />;
    case 'portfolio':
      return <Globe className="w-10 h-10 text-brand-blue" />;
    default:
      return <Shield className="w-10 h-10 text-brand-blue" />;
  }
};

const getProjectGradient = (id: string) => {
  switch (id) {
    case 'my-notes':
      return 'from-purple-100 to-pink-50';
    case 'bashbox':
      return 'from-cyan-100 to-blue-50';
    case 'brute-force':
      return 'from-orange-100 to-amber-50';
    case 'portfolio':
      return 'from-blue-100 to-indigo-50';
    default:
      return 'from-slate-100 to-slate-50';
  }
};

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24 bg-white relative border-t border-slate-200">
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
            My Real <span className="gradient-text gradient-blue-purple font-display">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="premium-card flex flex-col h-full overflow-hidden group"
            >
              {/* Header Container (Premium Gradients + Floating Icons, No Images) */}
              <div className={`relative aspect-video w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br ${getProjectGradient(proj.id)} flex items-center justify-center`}>
                <div className="absolute inset-0 light-grid opacity-25" />
                
                {/* Styled Floating Icon */}
                <div className="relative z-10 p-4 rounded-2xl bg-white/90 border border-slate-200/50 shadow-md group-hover:scale-110 transition-transform duration-300">
                  {getProjectIcon(proj.id)}
                </div>
              </div>

              {/* Content Box */}
              <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-brand-blue transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed line-clamp-4">
                    {proj.desc}
                  </p>
                </div>

                <div className="space-y-4 pt-1">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1">
                    {proj.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-medium font-display"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-950 font-bold font-display text-[10px] uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      Code
                    </a>
                    
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        className="flex-1 py-2 px-3 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold font-display text-[10px] uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
