import React from 'react';
import { kantorRakha, KANTOR_RAKHA_URL } from '../data/profile';

const KantorRakha = () => (
  <section id="kantor-rakha" className="bg-ink py-20 text-paper md:py-28">
    <div className="wrap">
      <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-paper/50">Side project · Playable</p>
          <h2 className="display mt-5 text-6xl md:text-8xl">
            Kantor
            <br />
            Rakha<span className="text-accent">.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-paper/75">{kantorRakha.description}</p>
          <a
            href={KANTOR_RAKHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 bg-accent px-6 py-3.5 font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Check out Kantor Rakha ↗
          </a>
        </div>
      </div>

      <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="group mt-12 block overflow-hidden border border-paper/15 md:mt-16">
        <img
          src={kantorRakha.image}
          alt="Kantor Rakha: an isometric office with characters at work"
          loading="lazy"
          decoding="async"
          width="1400"
          height="875"
          className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </a>

      <dl className="mt-10 grid gap-px overflow-hidden border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
        {kantorRakha.highlights.map(([title, text]) => (
          <div key={title} className="bg-ink p-5">
            <dt className="font-display text-lg font-bold">{title}</dt>
            <dd className="mt-1 text-sm text-paper/60">{text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 font-mono text-xs text-paper/40">{kantorRakha.tech.join(' · ')}</p>
    </div>
  </section>
);

export default KantorRakha;
