import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiArrowDownRight, FiX, FiCalendar, FiHeart, FiMapPin } from 'react-icons/fi';
import { profile, skills, KANTOR_RAKHA_URL } from '../data/profile';

const ease = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

function splitName(full) {
  const parts = full.trim().split(/\s+/);
  const last = parts.pop();
  return [parts.join(' '), last];
}

function InfoModal({ onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current && closeRef.current.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const rows = [
    { icon: FiCalendar, label: 'Tanggal Lahir', value: profile.birthDate },
    { icon: FiHeart, label: 'Hobi', value: profile.hobby },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-ink-950/70 p-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-title"
        className="card w-full max-w-sm overflow-hidden bg-ink-900/80 p-6"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="eyebrow">Data diri</span>
            <h3 id="info-title" className="h-display mt-3 text-3xl">
              Personal <span className="accent-serif text-lime">Information</span>
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-lime hover:text-lime"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="relative mt-6 flex items-center gap-4">
          <img
            src={profile.photo}
            alt=""
            width={900}
            height={1200}
            className="h-16 w-12 rounded-xl object-cover"
          />
          <div>
            <p className="font-medium">{profile.name}</p>
            <p className="font-mono text-xs text-mute">{profile.role}</p>
          </div>
        </div>

        <dl className="relative mt-6 space-y-2">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                <Icon size={13} className="text-lime" aria-hidden="true" />
                {label}
              </dt>
              <dd className="text-sm text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const [showInfo, setShowInfo] = useState(false);
  const closeInfo = useCallback(() => setShowInfo(false), []);
  const [first, last] = splitName(profile.name);
  const loop = [...skills, ...skills];

  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden pt-28 sm:pt-32">
      {/* Latar: grid + aurora */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] animate-aurora rounded-full bg-lime/[0.13] blur-[120px]" />
        <div
          className="absolute right-[-10rem] top-1/3 h-[32rem] w-[32rem] animate-aurora rounded-full bg-volt/20 blur-[130px]"
          style={{ animationDelay: '-6s' }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] animate-aurora rounded-full bg-cyan/10 blur-[120px]"
          style={{ animationDelay: '-12s' }}
        />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Teks */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.div {...rise(0.1)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="eyebrow">Portfolio 2027</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                <FiMapPin size={12} aria-hidden="true" /> Indonesia · GMT+7
              </span>
            </motion.div>

            <h1 className="h-display mt-6 text-[clamp(3rem,11vw,7.5rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.15 }}
                >
                  {first}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-3">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.27 }}
                >
                  <span className="accent-serif text-gradient pr-2">{last}</span>
                  <span className="text-lime">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.div {...rise(0.45)} className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-lime" aria-hidden="true" />
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-white">{profile.role}</p>
            </motion.div>

            <motion.p {...rise(0.55)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl">
              {profile.tagline}
            </motion.p>

            <motion.div {...rise(0.65)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-primary group">
                Lihat Proyek
                <FiArrowDownRight className="transition-transform group-hover:rotate-[-45deg]" aria-hidden="true" />
              </a>
              <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
                Cek Kantor Rakha
                <FiArrowUpRight
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Foto */}
          <motion.div
            className="order-1 mx-auto w-full max-w-[17rem] sm:max-w-xs lg:order-2 lg:col-span-5 lg:max-w-sm"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.2 }}
          >
            <div className="relative">
              <div
                className="absolute -inset-6 rounded-[2.5rem] bg-lime/20 blur-3xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setShowInfo(true)}
                className="group relative block w-full overflow-hidden rounded-4xl border border-white/10 bg-ink-800 p-2 text-left"
                aria-label="Lihat informasi pribadi"
              >
                <div className="relative overflow-hidden rounded-[1.6rem]">
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    width={900}
                    height={1200}
                    loading="eager"
                    fetchpriority="high"
                    className="aspect-[3/4] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" aria-hidden="true" />

                  <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inset-0 animate-blink rounded-full bg-lime" />
                      <span className="relative h-2 w-2 rounded-full bg-lime" />
                    </span>
                    Siap Kolaborasi
                  </span>

                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">{profile.brand} / ID</p>
                      <p className="text-base font-medium">{profile.nickname}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur-md transition-colors group-hover:bg-lime group-hover:text-ink-950">
                      Info <FiArrowUpRight size={12} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee skill */}
      <motion.div
        className="relative border-y border-white/[0.08] bg-white/[0.02] py-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div
          className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          aria-label="Keahlian"
        >
          <ul className="flex w-max animate-marquee items-center">
            {loop.map((s, i) => (
              <li
                key={`${s}-${i}`}
                aria-hidden={i >= skills.length ? 'true' : undefined}
                className="flex items-center gap-6 pr-6 text-xl font-medium tracking-tight text-white/80 sm:text-2xl"
              >
                <span>{s}</span>
                <span className="accent-serif text-lime" aria-hidden="true">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <AnimatePresence>{showInfo && <InfoModal onClose={closeInfo} />}</AnimatePresence>
    </section>
  );
}
