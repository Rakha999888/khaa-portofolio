import React from 'react';
import { profile, KANTOR_RAKHA_URL } from '../data/profile';

const Hero = () => (
  <section id="top" className="wrap grid gap-10 pb-16 pt-14 md:grid-cols-[1fr_280px] md:items-end md:gap-16 md:pb-24 md:pt-24">
    <div>
      <p className="label mb-6">{profile.role} · Indonesia</p>
      <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
        Halo, saya Rakha. Saya membangun website.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="button">
          Lihat proyek
        </a>
        <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="button-outline">
          Cek Kantor Rakha ↗
        </a>
      </div>
    </div>

    <figure className="w-48 md:w-full">
      <img
        src={profile.photo}
        alt={`Foto ${profile.name}`}
        width="900"
        height="1200"
        className="aspect-[3/4] w-full object-cover grayscale-[15%]"
      />
      <figcaption className="label mt-3">{profile.name}</figcaption>
    </figure>
  </section>
);

export default Hero;
