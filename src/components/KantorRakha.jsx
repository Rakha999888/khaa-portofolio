import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { kantorRakha, KANTOR_RAKHA_URL } from '../data/profile';

function KantorRakha() {
  return (
    <section id="kantor-rakha" className="section overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 animate-aurora rounded-full bg-lime/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 animate-aurora rounded-full bg-volt/20 blur-[130px]" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <span className="eyebrow">03 — Kantor Rakha</span>
          <h2 className="h-display mt-5 text-5xl md:text-7xl">
            Dunia <span className="accent-serif text-lime">kecil</span> yang hidup
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="card relative grid gap-10 overflow-hidden border-lime/20 p-6 shadow-[0_0_80px_-30px_rgba(198,255,61,0.45)] md:p-10 lg:grid-cols-5 lg:gap-12"
        >
          <div className="flex flex-col lg:col-span-2">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
              <span className="h-2 w-2 animate-blink rounded-full bg-lime" />
              LIVE · Jam WIB
            </span>
            <h3 className="h-display mt-6 text-4xl md:text-5xl">{kantorRakha.title}</h3>
            <p className="mt-5 text-base leading-relaxed text-white/70">{kantorRakha.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {kantorRakha.highlights.map((h) => (
                <span key={h} className="chip border-lime/30 text-lime">{h}</span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {kantorRakha.tech.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            <a
              href={KANTOR_RAKHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group mt-8 self-start"
            >
              Cek Kantor Rakha
              <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="relative pb-10 lg:col-span-3 lg:pb-16">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl">
              <div className="flex items-center gap-3 border-b border-white/10 bg-ink-800 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-lime/80" />
                </div>
                <div className="min-w-0 flex-1 truncate rounded-md bg-ink-950 px-3 py-1 text-center font-mono text-[11px] text-mute">
                  khaa.dev/kantor-rakha
                </div>
              </div>
              <img
                src={kantorRakha.image}
                alt={`${kantorRakha.title} - tampilan utama`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <motion.img
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              src={kantorRakha.image2}
              alt={`${kantorRakha.title} - tampilan kedua`}
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 right-0 w-1/2 rounded-xl border border-white/15 object-cover shadow-2xl sm:w-2/5"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default KantorRakha;
