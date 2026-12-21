import React, { useState } from 'react';
import { navItems, profile } from '../data/profile';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
        </a>

        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-mute transition-colors hover:text-ink">
              {item.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="text-sm md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="menu-hp" className="wrap flex flex-col border-t border-line py-2 md:hidden" aria-label="Navigasi">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="py-3 text-base" onClick={() => setOpen(false)}>
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
