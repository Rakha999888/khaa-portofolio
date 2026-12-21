import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data/profile';

function Projects() {
  return (
    <section id="projects" className="section overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 animate-aurora rounded-full bg-cyan/10 blur-[130px]" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <span className="eyebrow">02 — Proyek</span>
          <h2 className="h-display mt-5 text-5xl md:text-7xl">
            Karya <span className="accent-serif text-lime">pilihan</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const featured = i === 0;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`group card flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-lime/40 hover:shadow-[0_0_60px_-20px_rgba(198,255,61,0.5)] ${
                  featured ? 'md:col-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className={`h-display mt-4 ${featured ? 'text-4xl md:text-5xl' : 'text-3xl'}`}>{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  <a
                    href={p.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 self-start text-sm font-medium text-lime"
                  >
                    Lihat Demo
                    <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
