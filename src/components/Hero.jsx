import React from 'react';
import { profile, KANTOR_RAKHA_URL } from '../data/profile';
import Clock from './Clock';

const Hero = () => (
  <section id="top" className="wrap pb-16 pt-10 md:pb-24 md:pt-14">
    <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-b border-line pb-4 font-mono text-xs uppercase tracking-wider text-mute">
      <span>{profile.role}</span>
      <span>Based in {profile.location}</span>
      <span>
        Local time <Clock timeZone={profile.timeZone} />
      </span>
    </div>

    <h1 className="display mt-8 text-[17vw] md:mt-10 md:text-[10.5rem] lg:text-[12.5rem]">
      Muhammad
      <br />
      Rakha Akbar<span className="text-accent">.</span>
    </h1>

    <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1fr_auto] md:items-end">
      <div className="max-w-xl">
        <p className="text-xl leading-relaxed md:text-2xl md:leading-snug">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="button">
            See my work ↓
          </a>
          <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="button-outline">
            Check out Kantor Rakha ↗
          </a>
        </div>
      </div>

      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width="900"
        height="1200"
        className="aspect-[3/4] w-40 rotate-2 border-4 border-white object-cover shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)] md:w-56"
      />
    </div>
  </section>
);

export default Hero;
