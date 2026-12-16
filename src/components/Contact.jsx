import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/portfolioData';

const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const hasConfiguredBackend = Boolean(FORM_ENDPOINT);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: focus mailto link if clipboard access is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!hasConfiguredBackend) {
      const subjectText = formData.subject || `Portfolio Inquiry from ${formData.name}`;
      const bodyText = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        '',
        formData.message,
      ].join('\n');

      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        subjectText
      )}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      setStatus({
        state: 'info',
        text: 'Opened your default email client with a pre-filled draft to Madhesh B.',
      });
      return;
    }

    setStatus({ state: 'submitting', text: 'Sending message...' });

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus({
        state: 'success',
        text: 'Thank you! Your message has been sent.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        text: `Unable to send via the form endpoint right now. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let’s Connect & Collaborate"
          description="Open to AI/ML internships, software development roles, collaborative builds, and technical learning opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-white transition hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    linkedin.com/in/madhesh-b-7021b83b2
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            {/* Phone Card */}
            <a
              href={PROFILE.phoneHref}
              className="glass-card glass-card-hover flex items-center gap-3.5 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PROFILE.phoneDisplay}
                </p>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Honest service detection + mailto fallback) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white">
                Send a Message
              </h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                  hasConfiguredBackend
                    ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                }`}
              >
                {hasConfiguredBackend ? 'Form Service Active' : 'Email App Draft Mode'}
              </span>
            </div>

            {!hasConfiguredBackend && (
              <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-700/80 bg-slate-950/70 p-3.5 text-xs leading-relaxed text-slate-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>
                  No external form backend is configured yet. Submitting this form opens your
                  default email client pre-addressed to{' '}
                  <strong className="text-white">{PROFILE.email}</strong>—or configure{' '}
                  <code className="rounded bg-slate-900 px-1 py-0.5 font-mono text-sky-300">
                    VITE_CONTACT_FORM_ENDPOINT
                  </code>{' '}
                  in <code className="rounded bg-slate-900 px-1 py-0.5 font-mono">.env</code>{' '}
                  for direct web submissions.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship / Collaboration / Opportunity"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 focus:outline-none"
                />
              </div>

              {status.text && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                    status.state === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      : status.state === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border-sky-500/30 bg-sky-500/10 text-sky-200'
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status.state === 'submitting'
                  ? 'Sending...'
                  : hasConfiguredBackend
                  ? 'Send Message'
                  : 'Compose via Email App'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
