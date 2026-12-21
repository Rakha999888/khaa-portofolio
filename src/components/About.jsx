import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiFigma, FiPenTool, FiArrowUpRight } from 'react-icons/fi';
import { profile, skills, tools, projects } from '../data/profile';

const toolIcons = { 'VS Code': FiCode, Figma: FiFigma, Canva: FiPenTool };

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});

function About() {
  const stats = [
    { value: `${projects.length}+`, label: 'Proyek' },
    { value: '2025', label: 'Aktif sejak' },
    { value: 'Front-end', label: 'Fokus' },
  ];

  return (
    <section id="about" className="section overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 animate-aurora rounded-full bg-volt/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 animate-aurora rounded-full bg-lime/10 blur-[120px]" />
      <div className="container-x relative">
        <motion.div {...fade()} className="mb-12 md:mb-16">
          <span className="eyebrow">01 — Tentang</span>
          <h2 className="h-display mt-5 text-5xl md:text-7xl">
            Sedikit <span className="accent-serif text-lime">cerita</span> tentang saya
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <motion.div {...fade(0)} className="card card-hover relative overflow-hidden p-7 md:col-span-4 md:p-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Profil</span>
            <p className="mt-5 text-xl leading-relaxed text-white/90 md:text-3xl md:leading-snug">{profile.about}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="chip">{profile.role}</span>
              <span className="chip">Hobi: {profile.hobby}</span>
            </div>
          </motion.div>

          <motion.div {...fade(1)} className="card card-hover relative overflow-hidden p-7 md:col-span-2 md:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/15 blur-3xl" />
            <span className="font-mono text-6xl leading-none text-lime">“</span>
            <p className="font-serif text-2xl italic leading-snug text-white md:text-3xl">{profile.quoteTitle}</p>
            <p className="mt-3 font-serif text-lg italic leading-snug text-white/60">{profile.quoteBody}</p>
          </motion.div>

          <motion.div {...fade(2)} className="card card-hover p-7 md:col-span-3 md:p-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Skills</span>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="chip transition-colors hover:border-lime/50 hover:text-lime">{s}</span>
              ))}
            </div>
          </motion.div>

          <motion.div {...fade(3)} className="card card-hover p-7 md:col-span-3 md:p-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Tools</span>
            <ul className="mt-4 divide-y divide-white/10">
              {tools.map((t) => {
                const Icon = toolIcons[t.name] || FiCode;
                return (
                  <li key={t.name}>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3 text-white/80 transition-colors hover:text-lime"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="text-lg" />
                        {t.name}
                      </span>
                      <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {stats.map((s, i) => (
            <motion.div key={s.label} {...fade(4 + i)} className="card card-hover p-7 md:col-span-2 md:p-8">
              <div className="h-display text-4xl text-white md:text-5xl">{s.value}</div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
