import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { profile, navItems, KANTOR_RAKHA_URL } from '../data/profile';

const socials = [
  { icon: FiGithub, href: profile.github, label: 'GitHub' },
  { icon: FiLinkedin, href: profile.linkedin, label: 'LinkedIn' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sorot menu sesuai section yang sedang terlihat
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ids = navItems.map((n) => n.href.replace('#', ''));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    const home = document.getElementById('home');
    const onTop = () => {
      if (home && window.scrollY < home.offsetHeight * 0.5) setActive('');
    };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 px-4"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div
        className={`mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 py-2 pl-5 pr-2 backdrop-blur-xl transition-colors duration-300 ${
          scrolled ? 'bg-ink-900/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'bg-white/[0.04]'
        }`}
      >
        <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_rgba(198,255,61,0.9)]" aria-hidden="true" />
          <span>
            {profile.brand}
            <span className="accent-serif text-lime">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
                aria-current={isActive ? 'true' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hidden h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/5 hover:text-lime sm:inline-flex"
            >
              <Icon size={17} />
            </a>
          ))}
          <a
            href={KANTOR_RAKHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-ink-950 transition-all hover:bg-lime-soft hover:shadow-[0_0_30px_-6px_rgba(198,255,61,0.7)] md:inline-flex"
          >
            Cek Kantor Rakha
            <FiArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="card mx-auto mt-3 max-w-5xl overflow-hidden bg-ink-900/90 p-3 md:hidden"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <nav className="flex flex-col" aria-label="Navigasi seluler">
              {navItems.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg transition-colors hover:bg-white/5 ${
                    active === item.href ? 'text-lime' : 'text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-[11px] text-mute">0{i + 1}</span>
                </a>
              ))}
            </nav>
            <a
              href={KANTOR_RAKHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Cek Kantor Rakha
              <FiArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="mt-3 flex items-center justify-center gap-2 border-t border-white/10 pt-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-lime"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
