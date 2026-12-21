import React, { useState } from 'react';
import { projects } from '../data/profile';

// Work list. On desktop, hovering a row shows a screenshot that follows the cursor.
const Projects = () => {
  const [active, setActive] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <section id="work" className="section scroll-mt-14" onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      <div className="wrap">
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <h2 className="h2">Selected work</h2>
          <span className="font-mono text-xs text-mute">({String(projects.length).padStart(2, '0')})</span>
        </div>

        <ul className="border-t border-ink" onMouseLeave={() => setActive(null)}>
          {projects.map((project, i) => (
            <li key={project.title} className="border-b border-line">
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid grid-cols-[2rem_1fr] gap-x-3 py-7 md:grid-cols-[3.5rem_1.1fr_1fr_auto] md:items-baseline md:gap-x-8 md:py-8"
              >
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="col-span-2 mb-4 aspect-[16/10] w-full border border-line object-cover object-top md:hidden"
                />
                <span className="pt-1 font-mono text-xs text-mute md:pt-0 md:text-sm">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.03em] transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-accent md:text-5xl">
                  {project.title}
                </h3>
                <div className="col-start-2 mt-3 md:col-start-auto md:mt-0">
                  <p className="leading-relaxed text-mute">{project.description}</p>
                  <p className="mt-2 font-mono text-xs text-mute/80">{project.tech.join(' · ')}</p>
                </div>
                <span className="col-start-2 mt-3 font-mono text-xs text-mute md:col-start-auto md:mt-0 md:text-sm">
                  {project.year} <span className="md:hidden">· Visit</span> ↗
                </span>

              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="preview pointer-events-none fixed left-0 top-0 z-30 hidden w-80 md:block"
        style={{
          opacity: active === null ? 0 : 1,
          transform: `translate(${pos.x + 24}px, ${pos.y - 100}px) scale(${active === null ? 0.96 : 1})`,
        }}
      >
        {projects.map((project, i) => (
          <img
            key={project.title}
            src={project.image}
            alt=""
            loading="lazy"
            className={`aspect-[16/10] w-full border border-ink object-cover object-top shadow-2xl ${active === i ? 'block' : 'hidden'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
