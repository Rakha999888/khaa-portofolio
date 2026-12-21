import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '../data/profile';

const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_4718w6r',
  TEMPLATE_ID: 'template_xdqjmuo',
  PUBLIC_KEY: 'UjqBvRQSdC4FnInCQ',
};

const field =
  'mt-2 w-full border border-line bg-transparent px-3 py-3 text-ink placeholder-mute/60 outline-none transition-colors focus:border-ink';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      <div className="wrap grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Kontak</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">
            Ada proyek, tawaran kerja, atau sekadar mau ngobrol? Kirim pesan lewat form, atau hubungi langsung.
          </p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="label">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`} className="link text-lg">{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt className="label">WhatsApp</dt>
              <dd className="mt-1">
                <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="link text-lg">
                  {profile.whatsapp}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Nama
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className={field} />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className={field} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Pesan
            <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required className={`${field} resize-y`} />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={isSubmitting} className="button disabled:opacity-60">
              {isSubmitting ? 'Mengirim…' : 'Kirim pesan'}
            </button>
            <p role="status" className="text-sm">
              {submitStatus === 'success' && <span>Terima kasih, pesanmu sudah terkirim.</span>}
              {submitStatus === 'error' && (
                <span className="text-accent">Gagal mengirim. Coba lagi atau email langsung.</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
