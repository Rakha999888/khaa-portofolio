import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const DURATION = 1300; // ms untuk counter 0 -> 100
const HOLD = 300; // jeda singkat sebelum keluar

function seen() {
  try {
    return window.sessionStorage.getItem('introSeen') === '1';
  } catch (e) {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem('introSeen', '1');
  } catch (e) {
    /* abaikan */
  }
}

export default function Intro({ onDone }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(false);
  const rafRef = useRef(0);
  const timerRef = useRef(0);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    markSeen();
    onDone && onDone();
  };

  useEffect(() => {
    if (seen()) {
      doneRef.current = true;
      onDone && onDone();
      return undefined;
    }
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        timerRef.current = window.setTimeout(finish, HOLD);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const name = profile.nickname || 'Rakha';

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col justify-between overflow-hidden bg-ink-950 p-6 sm:p-10"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
        <span>{profile.brand} — Portfolio 2027</span>
        <button
          type="button"
          onClick={finish}
          className="rounded-full border border-white/15 px-3 py-1.5 text-white/80 transition-colors hover:border-lime hover:text-lime"
        >
          Lewati
        </button>
      </div>

      <div className="relative">
        <div className="overflow-hidden">
          <motion.h1
            className="h-display text-[22vw] text-white sm:text-[16vw]"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <span className="accent-serif text-lime">{name}</span>
            <span className="text-lime">.</span>
          </motion.h1>
        </div>
      </div>

      <div className="relative">
        <div className="mb-3 flex items-end justify-between font-mono text-mute">
          <span className="text-[11px] uppercase tracking-[0.22em]">Memuat pengalaman</span>
          <span className="text-4xl tabular-nums text-white sm:text-6xl">
            {String(count).padStart(3, '0')}
            <span className="text-lime">%</span>
          </span>
        </div>
        <div className="h-px w-full bg-white/10">
          <div className="h-px bg-lime" style={{ width: `${count}%` }} />
        </div>
      </div>
    </motion.div>
  );
}
