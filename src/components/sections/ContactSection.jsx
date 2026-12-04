import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Code2,
  Download,
  ExternalLink,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  ArrowUp,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle, EditorialReveal, GoldCornerFrame } from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

// Architecture ready for future backend/form service integration (leave null to use verified mailto fallback)
const CONTACT_FORM_ENDPOINT = null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('');

  const handleCopy = async (value, fieldKey) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setTimeout(() => {
        setCopiedField((curr) => (curr === fieldKey ? null : curr));
      }, 2400);
    } catch {
      // Fallback copy via temporary input if clipboard API is restricted
      const temp = document.createElement('input');
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedField(fieldKey);
      setTimeout(() => {
        setCopiedField((curr) => (curr === fieldKey ? null : curr));
      }, 2400);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const buildMailtoHref = () => {
    const subjectLine = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject.trim()}`
    );
    const bodyText = encodeURIComponent(
      `Hello Sri Divya Dharshini,\n\n${formData.message.trim()}\n\n—\nFrom: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`
    );
    return `mailto:${PERSONAL_INFO.contact.email}?subject=${subjectLine}&body=${bodyText}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before sending.');
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Future backend integration path (no secrets exposed in frontend)
    if (CONTACT_FORM_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setStatusMessage('Your message has been delivered successfully.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          'Unable to reach the messaging service right now. Please email directly instead.'
        );
      }
      return;
    }

    // Honest working mailto-based fallback when no backend service is configured
    const mailtoHref = buildMailtoHref();
    setFallbackMailtoUrl(mailtoHref);

    setTimeout(() => {
      window.location.href = mailtoHref;
      setStatus('success');
      setStatusMessage(
        'Your default email app has been opened with your message pre-filled. Complete sending from your email client.'
      );
    }, 320);
  };

  return (
    <div id="contact">
      {/* ===================================================================
          PART 1 — DEEP BLACK CONTACT SECTION ("THE NEXT CHAPTER STARTS HERE")
         =================================================================== */}
      <section className="relative bg-[#101010] text-[#F5EFE5] py-24 sm:py-32 overflow-x-clip border-t border-[#B69A68]/40">
        {/* Subtle luminous gold atmospheric aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(182,154,104,0.09)_0%,rgba(16,16,16,0)_72%)]"
        />

        {/* Subtle Copy Toast Notification */}
        <AnimatePresence>
          {copiedField && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-[#191817] border-[0.75px] border-[#C6AC7E] text-[#F5EFE5] text-xs uppercase tracking-[0.2em] flex items-center gap-2.5 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.85)]"
            >
              <Check className="w-3.5 h-3.5 text-[#C6AC7E]" />
              <span>
                {copiedField === 'email'
                  ? 'Email address copied'
                  : 'Phone number copied'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Masthead Strip */}
          <EditorialReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                <span className="label-micro text-[#C6AC7E] shrink-0">
                  10 — THE NEXT CHAPTER STARTS HERE
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.95, ease: EASE }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="gold-hairline-left flex-1"
                />
              </div>
              <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
            </div>

            <div className="max-w-4xl mb-14 sm:mb-16">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F5EFE5]">
                LET&apos;S TURN THE NEXT BIG IDEA INTO SOMETHING{' '}
                <span className="italic text-[#C6AC7E] normal-case font-editorial font-light">
                  Real.
                </span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#F5EFE5]/74 leading-[1.82] max-w-2xl">
                Have an interesting idea, an exciting opportunity or a problem worth solving? I&apos;d
                love to connect, exchange ideas and explore what we can build together.
              </p>
              <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#C6AC7E]/90 tracking-wide">
                &ldquo;Thoughtful engineering. Intelligent possibilities. Meaningful impact.&rdquo;
              </p>
            </div>
          </EditorialReveal>

          {/* ASYMMETRIC TWO-COLUMN CONTACT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT 5 COLS — DIRECT CONTACT, SOCIALS & RESUME ACTIONS */}
            <EditorialReveal className="lg:col-span-5 space-y-7">
              <GoldCornerFrame dark cornerSize={12} className="bg-[#191817] p-6 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-[#B69A68]/25">
                  <span className="label-micro text-[#C6AC7E]">Direct Channels</span>
                  <p className="mt-1.5 font-editorial text-2xl text-[#F5EFE5] font-light">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>

                {/* Email with mailto + Copy */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#F5EFE5]/45 block">
                    Email
                  </span>
                  <div className="flex items-start justify-between gap-2.5">
                    <a
                      href={`mailto:${PERSONAL_INFO.contact.email}`}
                      className="inline-flex items-start gap-2.5 text-sm text-[#F5EFE5]/90 hover:text-[#C6AC7E] transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-0.5 stroke-[1.5]" />
                      <span>{PERSONAL_INFO.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.contact.email, 'email')}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone with click-to-call + Copy */}
                <div className="space-y-1.5 pt-4 border-t border-[#B69A68]/20">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#F5EFE5]/45 block">
                    Phone
                  </span>
                  <div className="flex items-center justify-between gap-2.5">
                    <a
                      href={PERSONAL_INFO.contact.phoneHref}
                      className="inline-flex items-center gap-2.5 text-sm text-[#F5EFE5]/90 hover:text-[#C6AC7E] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#C6AC7E] shrink-0 stroke-[1.5]" />
                      <span>{PERSONAL_INFO.contact.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.contact.phone, 'phone')}
                      aria-label="Copy phone number"
                      title="Copy phone number"
                      className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Verified Social Profiles (LinkedIn, GitHub, LeetCode only) */}
                <div className="pt-5 border-t border-[#B69A68]/20">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#F5EFE5]/45 block mb-3.5">
                    Online Profiles
                  </span>
                  <div className="space-y-2.5">
                    {[
                      { label: 'LinkedIn', href: PERSONAL_INFO.contact.linkedin, icon: Linkedin },
                      { label: 'GitHub', href: PERSONAL_INFO.contact.github, icon: Github },
                      { label: 'LeetCode', href: PERSONAL_INFO.contact.leetcode, icon: Code2 },
                    ].map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between px-4 py-2.5 bg-[#101010] border-[0.75px] border-[#B69A68]/30 hover:border-[#C6AC7E] transition-all"
                      >
                        <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F5EFE5]/88 group-hover:text-[#C6AC7E] transition-colors">
                          <Icon className="w-3.5 h-3.5 text-[#C6AC7E]" />
                          {label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A68] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>
              </GoldCornerFrame>

              {/* Prominent Resume Download & Open Box */}
              <GoldCornerFrame dark cornerSize={10} className="bg-[#191817] p-6 sm:p-7">
                <span className="label-micro text-[#C6AC7E]">Curriculum Vitae</span>
                <p className="mt-2 text-xs sm:text-sm text-[#F5EFE5]/68 leading-relaxed">
                  Download or preview my latest resume PDF directly.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={PERSONAL_INFO.resumeFile}
                    download={PERSONAL_INFO.resumeFileName}
                    className="flex-1 min-w-[175px] inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#E9DFD0] text-[#101010] text-[10.5px] uppercase tracking-[0.22em] font-medium hover:bg-[#C6AC7E] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.resumeFile}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[10.5px] uppercase tracking-[0.2em] text-[#F5EFE5] border-[0.75px] border-[#B69A68]/55 hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 transition-colors"
                  >
                    <span>Open Resume</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C6AC7E]" />
                  </a>
                </div>
              </GoldCornerFrame>
            </EditorialReveal>

            {/* RIGHT 7 COLS — INTERACTIVE VALIDATED CONTACT FORM */}
            <EditorialReveal className="lg:col-span-7" delay={0.08}>
              <GoldCornerFrame dark cornerSize={14} className="bg-[#191817] p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#B69A68]/25 mb-7">
                  <div>
                    <span className="label-micro text-[#C6AC7E]">Send a Message</span>
                    <h3 className="mt-1 font-editorial text-3xl font-light text-[#F5EFE5]">
                      Start a Conversation
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/50">
                    Direct Email Composer
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] mb-2"
                      >
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 bg-[#101010] text-sm text-[#F5EFE5] placeholder:text-[#F5EFE5]/30 border-[0.75px] transition-colors focus:outline-none ${
                          errors.name
                            ? 'border-[#C6AC7E]'
                            : 'border-[#B69A68]/35 focus:border-[#C6AC7E]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#C6AC7E] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] mb-2"
                      >
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 bg-[#101010] text-sm text-[#F5EFE5] placeholder:text-[#F5EFE5]/30 border-[0.75px] transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-[#C6AC7E]'
                            : 'border-[#B69A68]/35 focus:border-[#C6AC7E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#C6AC7E] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] mb-2"
                    >
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="Internship opportunity, project collaboration, or inquiry"
                      className={`w-full px-4 py-3 bg-[#101010] text-sm text-[#F5EFE5] placeholder:text-[#F5EFE5]/30 border-[0.75px] transition-colors focus:outline-none ${
                        errors.subject
                          ? 'border-[#C6AC7E]'
                          : 'border-[#B69A68]/35 focus:border-[#C6AC7E]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-[#C6AC7E] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] mb-2"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share your idea, opportunity, or question..."
                      className={`w-full px-4 py-3 bg-[#101010] text-sm text-[#F5EFE5] placeholder:text-[#F5EFE5]/30 border-[0.75px] transition-colors focus:outline-none resize-y ${
                        errors.message
                          ? 'border-[#C6AC7E]'
                          : 'border-[#B69A68]/35 focus:border-[#C6AC7E]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#C6AC7E] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Honest Submission Status Feedback */}
                  {status !== 'idle' && statusMessage && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`p-4 border-[0.75px] text-xs sm:text-sm flex flex-col gap-2 ${
                        status === 'success'
                          ? 'bg-[#101010] border-[#C6AC7E]/70 text-[#F5EFE5]'
                          : 'bg-[#101010] border-[#B69A68]/60 text-[#C6AC7E]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {status === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-0.5" />
                        )}
                        <span className="leading-relaxed">{statusMessage}</span>
                      </div>
                      {status === 'success' && fallbackMailtoUrl && (
                        <a
                          href={fallbackMailtoUrl}
                          className="ml-6 text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] underline underline-offset-4 hover:text-[#F5EFE5] w-fit"
                        >
                          Open Email App Again ↗
                        </a>
                      )}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-[#C6AC7E] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Preparing Email...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-[#F5EFE5]/48">
                      Opens your mail client pre-addressed to{' '}
                      <span className="text-[#C6AC7E]/80">{PERSONAL_INFO.contact.email}</span>
                    </p>
                  </div>
                </form>
              </GoldCornerFrame>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* ===================================================================
          PART 2 — PREMIUM MINIMAL WARM-BEIGE FOOTER
         =================================================================== */}
      <footer className="relative bg-[#E9DFD0] text-[#101010] pt-16 pb-12 border-t border-[#B69A68]/50 overflow-hidden">
        {/* Subtle Editorial Monogram Watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-monument text-[clamp(6rem,16vw,13rem)] leading-none text-[#4B4035]/[0.05] absolute -bottom-6 right-6 tracking-widest"
        >
          {PERSONAL_INFO.monogram}
        </span>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#B69A68]/40 items-end">
            {/* Identity Block */}
            <div className="lg:col-span-7">
              <p className="font-monument uppercase text-2xl sm:text-3xl tracking-[0.04em] text-[#101010]">
                SRI DIVYA DHARSHINI V S
              </p>
              <p className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4B4035]">
                AI/ML ENGINEER <span className="text-[#B69A68] mx-1.5">|</span> GENERATIVE AI{' '}
                <span className="text-[#B69A68] mx-1.5">|</span> FULL-STACK DEVELOPER
              </p>
              <p className="mt-3 font-editorial italic text-xl text-[#4B4035]">
                &ldquo;Building with curiosity. Engineering with purpose.&rdquo;
              </p>
            </div>

            {/* Minimal Quick Links */}
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-[#4B4035]">
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#101010] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#101010] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.contact.leetcode}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#101010] transition-colors"
              >
                LeetCode
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="hover:text-[#101010] transition-colors"
              >
                Email
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 text-[#101010] border-b border-[#B69A68] pb-0.5 hover:text-[#B69A68] transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Bottom Copyright & Closing Statement */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10.5px] uppercase tracking-[0.2em] text-[#4B4035]/80">
            <span>&copy; 2026 Sri Divya Dharshini V S. All rights reserved.</span>
            <span className="inline-flex items-center gap-2 text-[#4B4035]">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#B69A68]" />
              <span>DESIGNED WITH PURPOSE. BUILT WITH CURIOSITY.</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
