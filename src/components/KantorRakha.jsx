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

      <div className="mt-12 md:mt-16">
        <div className="mb-3 flex items-center justify-between font-mono text-xs text-paper/50">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Live, running right here
          </span>
          <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            Open full screen ↗
          </a>
        </div>
        <div className="aspect-[4/5] w-full overflow-hidden border border-paper/15 bg-[#9fd0ff] sm:aspect-[16/10]">
          <iframe
            src={KANTOR_RAKHA_URL}
            title="Kantor Rakha, live"
            loading="lazy"
            className="h-full w-full"
          />
        </div>
      </div>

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
