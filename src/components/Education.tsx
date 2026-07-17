import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, CheckSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 bg-white relative border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-slate-900"
          >
            Academic <span className="gradient-text gradient-blue-purple font-display">Record</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-slate-200 ml-4 md:ml-6 space-y-10">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Node Indicator Icon */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-slate-200 group-hover:border-brand-blue flex items-center justify-center text-slate-400 group-hover:text-brand-blue transition-all duration-300 shadow-sm z-10">
                <GraduationCap className="w-4 h-4" />
              </div>

              {/* Card content */}
              <div className="premium-card p-6 md:p-8 space-y-4 hover:border-brand-blue/20">
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base md:text-lg text-slate-900 group-hover:text-brand-blue transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">
                      {item.institution}
                    </p>
                  </div>
                  
                  {/* Badge */}
                  <span className="shrink-0 self-start md:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-wide">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.duration}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {item.location}
                  </span>
                  {item.score && (
                    <span className="flex items-center gap-1 font-semibold text-brand-blue">
                      <span>•</span>
                      <span>Score: {item.score}</span>
                    </span>
                  )}
                </div>

                {/* Bullets */}
                <ul className="space-y-2 pt-3 border-t border-slate-100">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-xs text-slate-500 font-sans flex items-start gap-2 leading-relaxed">
                      <CheckSquare className="w-3.5 h-3.5 text-brand-blue/40 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
