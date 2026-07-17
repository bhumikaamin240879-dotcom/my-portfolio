import { motion } from 'framer-motion';
import { Code, Globe, Shield, Cloud, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming languages':
      return <Code className="w-5 h-5" />;
    case 'web development':
      return <Globe className="w-5 h-5" />;
    case 'cyber security':
      return <Shield className="w-5 h-5" />;
    case 'cloud computing':
      return <Cloud className="w-5 h-5" />;
    case 'tools':
      return <Wrench className="w-5 h-5" />;
    default:
      return <Code className="w-5 h-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming languages':
      return 'text-brand-blue bg-brand-blue/5 border-brand-blue/10';
    case 'web development':
      return 'text-brand-cyan bg-brand-cyan/5 border-brand-cyan/10';
    case 'cyber security':
      return 'text-brand-orange bg-brand-orange/5 border-brand-orange/10';
    case 'cloud computing':
      return 'text-brand-purple bg-brand-purple/5 border-brand-purple/10';
    case 'tools':
      return 'text-slate-600 bg-slate-50 border-slate-200/60';
    default:
      return 'text-brand-blue bg-brand-blue/5 border-brand-blue/10';
  }
};

const getBadgeStyle = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming languages':
      return 'bg-blue-50 border-blue-100 text-blue-700 hover:bg-blue-100';
    case 'web development':
      return 'bg-cyan-50 border-cyan-100 text-cyan-700 hover:bg-cyan-100';
    case 'cyber security':
      return 'bg-orange-50 border-orange-100 text-orange-700 hover:bg-orange-100';
    case 'cloud computing':
      return 'bg-purple-50 border-purple-100 text-purple-700 hover:bg-purple-100';
    case 'tools':
      return 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200';
    default:
      return 'bg-slate-150 border-slate-200 text-slate-700';
  }
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="orb-cyan right-1/4 top-1/3 opacity-30 animate-pulse-slow" />
      <div className="orb-purple left-1/4 bottom-1/4 opacity-30" />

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
            Technical <span className="gradient-text gradient-blue-purple font-display">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIdx * 0.08 }}
              className="premium-card p-6 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3.5 mb-5 pb-3 border-b border-slate-100">
                  <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${getCategoryColor(group.category)}`}>
                    {getCategoryIcon(group.category)}
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900 tracking-wide">
                    {group.category}
                  </h3>
                </div>

                {/* Badges Container */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIdx) => (
                    <span
                      key={skillIdx}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide transition-colors duration-200 ${getBadgeStyle(group.category)}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
