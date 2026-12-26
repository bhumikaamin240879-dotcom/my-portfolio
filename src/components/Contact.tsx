import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { SectionHeading, TiltCard } from './MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type BackendStatus = 'checking' | 'ready' | 'unconfigured' | 'offline';
type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export default function Contact() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [backendStatus, setBackendStatus] = useState<BackendStatus>('checking');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function checkBackend() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/health`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          setBackendStatus('offline');
          return;
        }
        const payload = (await res.json()) as { ok?: boolean; mailConfigured?: boolean };
        setBackendStatus(payload.mailConfigured ? 'ready' : 'unconfigured');
      } catch {
        if (!controller.signal.aborted) {
          setBackendStatus('offline');
        }
      }
    }

    checkBackend();
    return () => controller.abort();
  }, []);

  const validate = () => {
    const nextErrors: Partial<FormState> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState('sending');
    setFeedbackMessage('');

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        if (payload.configured === false) {
          setBackendStatus('unconfigured');
        }
        setSubmitState('error');
        setFeedbackMessage(
          payload.error || 'Could not send message via backend mail server.'
        );
        return;
      }

      setBackendStatus('ready');
      setSubmitState('success');
      setFeedbackMessage(payload.message || 'Your message has been sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setBackendStatus('offline');
      setSubmitState('error');
      setFeedbackMessage(
        'Mail backend server is unreachable right now. Start the Flask backend (`npm run backend`) or use the direct email option below.'
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setFeedbackMessage('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative bg-slate-50/55 dark:bg-[#090f20]/55 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          titlePrefix="Contact"
          titleHighlight="Me"
          subtitle="Open to internship opportunities, technical discussions, and collaborative projects."
          className="mb-16"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <TiltCard accent="violet" delay={0.05} className="rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span className="w-11 h-11 rounded-xl bg-violet-100 border border-violet-200 text-violet-600 dark:bg-violet-500/20 dark:border-violet-500/30 dark:text-violet-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                      {personal.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </TiltCard>

            {/* Phone Card */}
            <TiltCard accent="cyan" delay={0.1} className="rounded-2xl p-5">
              <a
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 group"
              >
                <span className="w-11 h-11 rounded-xl bg-sky-100 border border-sky-200 text-sky-600 dark:bg-sky-500/20 dark:border-sky-500/30 dark:text-sky-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {personal.phone}
                  </p>
                </div>
              </a>
            </TiltCard>

            {/* Location Card */}
            <TiltCard accent="emerald" delay={0.15} className="rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-600 dark:bg-emerald-500/20 dark:border-emerald-500/30 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white">
                    {personal.location}
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Professional Social Links */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <TiltCard accent="indigo" delay={0.2} className="rounded-2xl p-4">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-300 font-semibold text-xs sm:text-sm"
                >
                  <LinkedinIcon className="w-4 h-4 text-indigo-500" />
                  <span>LinkedIn</span>
                </a>
              </TiltCard>

              <TiltCard accent="pink" delay={0.24} className="rounded-2xl p-4">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 text-slate-800 dark:text-slate-100 hover:text-pink-600 dark:hover:text-pink-300 font-semibold text-xs sm:text-sm"
                >
                  <GithubIcon className="w-4 h-4 text-pink-500" />
                  <span>GitHub</span>
                </a>
              </TiltCard>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8"
          >
            {/* Backend Connection Status Banner */}
            {backendStatus === 'ready' && (
              <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-2.5 text-xs text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  <strong>Mail service connected:</strong> Messages sent here are delivered directly to {personal.email}.
                </span>
              </div>
            )}

            {backendStatus === 'unconfigured' && (
              <div className="mb-6 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Backend running, SMTP not configured:</strong> Add <code>MAIL_USERNAME</code> and <code>MAIL_PASSWORD</code> in <code>backend/.env</code> to enable email delivery, or email{' '}
                  <a href={`mailto:${personal.email}`} className="underline font-semibold">
                    {personal.email}
                  </a>{' '}
                  directly.
                </span>
              </div>
            )}

            {backendStatus === 'offline' && (
              <div className="mb-6 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                <Info className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Mail backend offline:</strong> Start the Flask mail server (<code>python backend/app.py</code>) to send directly from this form, or use the <strong>Email Directly</strong> button.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                    errors.subject
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                  }`}
                />
                {errors.subject && (
                  <p className="text-[11px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2.5 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 space-y-2.5 text-xs text-red-700 dark:text-red-300">
                  <div className="flex items-start gap-2 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{feedbackMessage}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Pre-filled Message in Email App</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'sending'}
                  className="shine-on-hover inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:brightness-110 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-md shadow-fuchsia-500/25 transition-all cursor-pointer"
                >
                  {submitState === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-violet-400 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-violet-500" />
                  <span>Email Directly</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
