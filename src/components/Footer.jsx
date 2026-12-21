import React from 'react';
import { profile, KANTOR_RAKHA_URL } from '../data/profile';

const Footer = () => (
  <footer className="border-t border-ink">
    <div className="wrap flex flex-col gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <div className="flex flex-wrap gap-5">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
        <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="link">Kantor Rakha</a>
        <a href="#top" className="link">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;
