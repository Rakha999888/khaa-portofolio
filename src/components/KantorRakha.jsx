import React from 'react';
import { kantorRakha, KANTOR_RAKHA_URL } from '../data/profile';

const KantorRakha = () => (
  <section id="kantor-rakha" className="section bg-ink text-paper">
    <div className="wrap grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-14">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-paper/60">Proyek pribadi</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">{kantorRakha.title}</h2>
        <p className="mt-5 leading-relaxed text-paper/75">{kantorRakha.description}</p>
        <ul className="mt-6 space-y-1 text-sm text-paper/75">
          {kantorRakha.highlights.map((h) => (
            <li key={h}>· {h}</li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-xs text-paper/50">{kantorRakha.tech.join(' / ')}</p>
        <a
          href={KANTOR_RAKHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
        >
          Cek Kantor Rakha ↗
        </a>
      </div>

      <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="block">
        <img
          src={kantorRakha.image}
          alt="Tampilan Kantor Rakha: kantor isometrik dengan karyawan yang sedang bekerja"
          loading="lazy"
          decoding="async"
          width="1400"
          height="875"
          className="w-full border border-paper/15"
        />
      </a>
    </div>
  </section>
);

export default KantorRakha;
