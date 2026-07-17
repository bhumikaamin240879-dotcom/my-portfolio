import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Award, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const getCertificationIcon = (title: string) => {
  if (title.toLowerCase().includes('python') || title.toLowerCase().includes('bootcamp')) {
    return <Award className="w-6 h-6 text-brand-blue" />;
  }
  return <Trophy className="w-6 h-6 text-brand-orange" />;
};

const getCertificationColor = (title: string) => {
  if (title.toLowerCase().includes('python') || title.toLowerCase().includes('bootcamp')) {
    return 'bg-brand-blue/5 border-brand-blue/10 text-brand-blue';
  }
  return 'bg-brand-orange/5 border-brand-orange/10 text-brand-orange';
};

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Orb */}
      <div className="orb-purple left-1/3 top-1/4 opacity-30 animate-pulse-slow" />
      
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
            Certifications & <span className="gradient-text gradient-blue-purple font-display">Credentials</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 max-w-4xl mx-auto gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="premium-card p-6 flex flex-col justify-between relative group border-slate-200"
            >
              {/* Icon & Title info */}
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors duration-300 ${getCertificationColor(cert.title)}`}>
                  {getCertificationIcon(cert.title)}
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-slate-900 leading-snug group-hover:text-brand-blue transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Bottom detail credentials */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Obtained {cert.date}</span>
                </div>
                
                {cert.credentialId && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                      ID: {cert.credentialId}
                    </span>
                    {cert.verificationUrl && (
                      <a 
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-brand-blue font-bold uppercase tracking-wider hover:underline"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verify
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
