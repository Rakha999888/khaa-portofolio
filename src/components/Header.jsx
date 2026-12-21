import React, { useState } from 'react';
import { navItems, profile } from '../data/profile';
import Clock from './Clock';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-14 items-center justify-between text-sm">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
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
          className="font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="wrap flex flex-col border-t border-line pb-4 pt-2 md:hidden" aria-label="Mobile">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display py-2 text-3xl font-bold tracking-tight"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
