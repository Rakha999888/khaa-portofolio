import React from 'react';
import { FiGithub, FiLinkedin, FiArrowUp, FiArrowRight } from 'react-icons/fi';
import { profile, navItems, KANTOR_RAKHA_URL } from '../data/profile';

const socialLinks = [
  { icon: FiGithub, label: 'GitHub', url: profile.github },
  { icon: FiLinkedin, label: 'LinkedIn', url: profile.linkedin },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-900/60">
      <div className="container-x pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Ajakan + sosial */}
          <div className="md:col-span-5">
            <p className="h-display text-3xl md:text-4xl">
              Yuk ngobrol <span className="accent-serif text-lime">sekarang</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 hover:text-lime"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Link cepat */}
          <nav aria-label="Tautan cepat" className="md:col-span-3">
            <p className="eyebrow">Navigasi</p>
            <ul className="mt-5 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 text-white/70 transition-colors duration-300 hover:text-lime"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kantor Rakha */}
          <div className="md:col-span-4">
            <p className="eyebrow">Proyek</p>
            <a
              href={KANTOR_RAKHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group mt-5 flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <span>
                <span className="block text-white">Cek Kantor Rakha</span>
                <span className="mt-1 block text-sm text-mute">Kantor open world isometrik</span>
              </span>
              <FiArrowRight
                className="h-5 w-5 flex-shrink-0 text-lime transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Wordmark raksasa */}
        <div
          className="mt-16 select-none overflow-hidden text-center font-sans text-[18vw] font-semibold leading-[0.8] tracking-tighter md:mt-20"
          aria-hidden="true"
        >
          <span className="text-gradient opacity-[0.14]">{profile.brand}</span>
        </div>

        {/* Bawah */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-8 text-sm text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-white/70 transition-colors duration-300 hover:border-lime/40 hover:text-lime"
          >
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
            Kembali ke atas
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
