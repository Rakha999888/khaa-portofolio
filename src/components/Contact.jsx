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
      <div className="wrap">
        <p className="label">Contact</p>
        <h2 className="display mt-4 text-[3.4rem] leading-[0.9] sm:text-7xl md:text-9xl">
          Let&rsquo;s work
          <br />
          together<span className="text-accent">.</span>
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all font-display text-[6.2vw] font-bold tracking-tight underline sm:text-2xl decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-4xl"
        >
          {profile.email}
        </a>

        <div className="mt-12 grid gap-10 md:mt-16 md:gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <p className="max-w-sm text-lg leading-relaxed text-mute">
              Have a project, a job offer, or just want to chat? Send a message, or reach me on WhatsApp.
            </p>
            <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="link mt-5 inline-block text-lg">
              WhatsApp {profile.whatsapp} ↗
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className={field} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className={field} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              Message
              <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required className={`${field} resize-y`} />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={isSubmitting} className="button w-full justify-center disabled:opacity-60 sm:w-auto">
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
              <p role="status" className="text-sm">
                {submitStatus === 'success' && <span>Thanks, your message has been sent.</span>}
                {submitStatus === 'error' && (
                  <span className="text-accent">Could not send. Please try again or email me directly.</span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
