import React from 'react';
import { profile, KANTOR_RAKHA_URL } from '../data/profile';
import Clock from './Clock';

const Hero = () => (
  <section id="top" className="wrap pb-14 pt-6 md:pb-24 md:pt-14">
    <div className="grid grid-cols-2 gap-y-1 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-wider text-mute sm:flex sm:justify-between sm:text-xs">
      <span>{profile.role}</span>
      <span className="text-right sm:text-left">{profile.location}</span>
      <span className="col-span-2 flex items-center gap-2 sm:col-span-1">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        Local time <Clock timeZone={profile.timeZone} />
      </span>
    </div>

    <h1 className="display mt-6 text-[16.6vw] sm:text-[15vw] md:mt-10 md:text-[10.5rem] lg:text-[12.5rem]">
      Muhammad
      <br />
      Rakha Akbar<span className="text-accent">.</span>
    </h1>

    <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
      <div className="flex items-start gap-5 md:block md:max-w-xl">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="900"
          height="1200"
          className="aspect-[3/4] w-24 shrink-0 rotate-2 border-[3px] border-white object-cover shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)] md:hidden"
        />
        <p className="text-lg leading-relaxed md:text-2xl md:leading-snug">{profile.intro}</p>
      </div>

      <img
        src={profile.photo}
        alt=""
        aria-hidden="true"
        width="900"
        height="1200"
        className="row-span-2 hidden aspect-[3/4] w-56 rotate-2 border-4 border-white object-cover shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:rotate-0 md:block"
      />

      <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap md:-mt-2">
        <a href="#work" className="button justify-center">
          See my work ↓
        </a>
        <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="button-outline justify-center">
          Check out Kantor Rakha ↗
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
