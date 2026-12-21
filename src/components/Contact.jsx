import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMessageCircle, FiArrowRight, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { profile } from '../data/profile';

const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_4718w6r',
  TEMPLATE_ID: 'template_xdqjmuo',
  PUBLIC_KEY: 'UjqBvRQSdC4FnInCQ'
};

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors duration-300 focus:border-lime/60 focus:bg-white/[0.05]';

const contactMethods = [
  {
    icon: FiMail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: FiMessageCircle,
    label: 'WhatsApp',
    value: profile.whatsapp,
    href: profile.whatsappUrl,
    external: true,
  },
];

const Spinner = () => (
  <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_name: 'Rakha',
        message: formData.message,
      };

      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kiri: heading dan kontak */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">04 — Kontak</span>
            <h2 className="h-display mt-6 text-5xl md:text-7xl">
              Mari bikin sesuatu yang <span className="accent-serif text-lime">keren</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mute md:text-lg">
              Punya ide proyek, peluang kerja, atau sekadar mau ngobrol soal web dan game? Kirim pesan, aku balas secepatnya.
            </p>

            <div className="mt-10 space-y-3">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="card card-hover group flex items-center gap-4 rounded-2xl p-4 md:p-5"
                  >
                    <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime transition-colors duration-300 group-hover:bg-lime/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{method.label}</span>
                      <span className="mt-0.5 block truncate text-white">{method.value}</span>
                    </span>
                    <FiArrowRight
                      className="h-5 w-5 flex-shrink-0 text-mute transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Kanan: form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="card space-y-5 rounded-3xl p-6 md:p-10">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/70">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Nama kamu"
                    autoComplete="name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="kamu@email.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/70">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Halo Rakha, aku mau ngobrolin..."
                  required
                />
              </div>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-lime/30 bg-lime/10 p-4 text-lime"
                >
                  <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span>Terima kasih! Pesanmu sudah terkirim.</span>
                </div>
              )}
              {submitStatus === 'error' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
                >
                  <FiAlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span>Gagal mengirim. Coba lagi atau email langsung.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Spinner />
                    Mengirim...
                  </>
                ) : (
                  'Kirim Pesan'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
