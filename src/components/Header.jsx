import React, { useEffect, useState } from 'react';
import { navItems, profile, KANTOR_RAKHA_URL } from '../data/profile';
import Clock from './Clock';

const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-14 items-center justify-between text-sm">
        <a href="#top" className="font-display text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          Rakha<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-mute transition-colors hover:text-ink">
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden font-mono text-xs text-mute md:block">
          {profile.city} <Clock timeZone={profile.timeZone} />
        </div>

        <button
          type="button"
          className="flex items-center gap-2 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
          <span className="flex w-4 flex-col gap-[3px]" aria-hidden="true">
            <span className={`h-[1.5px] bg-ink transition-transform ${open ? 'translate-y-[2.25px] rotate-45' : ''}`} />
            <span className={`h-[1.5px] bg-ink transition-transform ${open ? '-translate-y-[2.25px] -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

    </header>
      {open && (
        <nav
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-14 z-50 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-8 pt-4 md:hidden"
          aria-label="Mobile"
        >
          <div>
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between border-b border-line py-5"
                onClick={() => setOpen(false)}
              >
                <span className="flex items-baseline gap-3">
                  <span className="w-5 font-mono text-[11px] text-mute">0{i + 1}</span>
                  <span className="font-display text-3xl font-bold tracking-[-0.03em]">{item.name}</span>
                </span>
                <span className="text-mute" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <div className="space-y-4">
            <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="button w-full justify-center">
              Check out Kantor Rakha ↗
            </a>
            <div className="flex justify-between font-mono text-xs text-mute">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <span>
                {profile.city} <Clock timeZone={profile.timeZone} />
              </span>
            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Header;
