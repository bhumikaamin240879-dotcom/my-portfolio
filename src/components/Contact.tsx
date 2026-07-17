import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, AlertCircle, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const { contact } = portfolioData.personalInfo;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = () => {
    const tempErrors: typeof errors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    // Simulate sending message
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      // Reset status after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Orb */}
      <div className="orb-cyan left-1/4 bottom-1/3 opacity-30 animate-pulse-slow" />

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
            Get In <span className="gradient-text gradient-blue-purple font-display">Touch</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Contact Information Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <h3 className="font-display font-bold text-xl text-slate-900 leading-snug">
                Let's discuss internship opportunities or technical projects.
              </h3>
              <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed">
                I am highly responsive to email communications and open to interviews, technical discussions, or coding challenges.
              </p>
            </div>

            {/* Channels Cards */}
            <div className="space-y-4 pt-2">
              {/* Email Card */}
              <a 
                href={`mailto:${contact.email}`} 
                className="premium-card p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-300 group block border-slate-200"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 border border-brand-blue/10 group-hover:border-brand-blue/45 flex items-center justify-center text-brand-blue shrink-0 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Email Address</div>
                  <div className="text-xs font-semibold text-slate-700 font-mono group-hover:text-brand-blue transition-colors truncate">{contact.email}</div>
                </div>
              </a>

              {/* Phone Card */}
              <a 
                href={`tel:${contact.phone}`} 
                className="premium-card p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-300 group block border-slate-200"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/5 border border-brand-cyan/10 group-hover:border-brand-cyan/45 flex items-center justify-center text-brand-cyan shrink-0 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Mobile Number</div>
                  <div className="text-xs font-semibold text-slate-700 font-mono group-hover:text-brand-cyan transition-colors">{contact.phone}</div>
                </div>
              </a>

              {/* Location Card */}
              <div className="premium-card p-4 flex items-center gap-4 border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/5 border border-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Location</div>
                  <div className="text-xs font-semibold text-slate-700">{contact.location}</div>
                </div>
              </div>

              {/* Social links grid */}
              <div className="grid grid-cols-2 gap-4">
                <a 
                  href={contact.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="premium-card p-4 flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-300 group border-slate-200"
                >
                  <LinkedinIcon className="w-5 h-5 text-slate-400 group-hover:text-brand-blue transition-colors" />
                  <span className="text-xs font-bold text-slate-700 font-display uppercase tracking-wider">LinkedIn</span>
                </a>
                
                <a 
                  href={contact.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="premium-card p-4 flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-300 group border-slate-200"
                >
                  <GithubIcon className="w-5 h-5 text-slate-400 group-hover:text-brand-blue transition-colors" />
                  <span className="text-xs font-bold text-slate-700 font-display uppercase tracking-wider">GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 premium-card p-6 md:p-8 hover:border-brand-blue/15 border-slate-200"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Status Banner */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-green-50 border border-green-150 flex items-center gap-3 text-green-700 text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600" />
                    <span>Message transmitted successfully! I will get back to you soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl bg-white border ${
                    errors.name ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                  } text-slate-800 placeholder:text-slate-350 focus:outline-none transition-colors text-xs font-medium`}
                />
                {errors.name && (
                  <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white border ${
                    errors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                  } text-slate-800 placeholder:text-slate-350 focus:outline-none transition-colors text-xs font-medium`}
                />
                {errors.email && (
                  <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Bhumika, I would love to connect with you regarding an internship role..."
                  className={`w-full px-4 py-3 rounded-xl bg-white border ${
                    errors.message ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                  } text-slate-800 placeholder:text-slate-350 focus:outline-none transition-colors text-xs font-medium resize-none`}
                />
                {errors.message && (
                  <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold font-display tracking-wider text-xs uppercase flex items-center justify-center gap-1.5 shadow-[0_4px_15px_rgba(37,99,235,0.2)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.35)] disabled:opacity-40 transition-all duration-300 cursor-pointer"
              >
                {status === 'sending' ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Transmit Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
