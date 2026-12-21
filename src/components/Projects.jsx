import React from 'react';
import { projects } from '../data/profile';

const Projects = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <div className="mb-10 flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Proyek</h2>
        <span className="label">{projects.length} proyek</span>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-5 py-8 md:grid-cols-[240px_1fr_auto] md:items-start md:gap-8"
            >
              <img
                src={project.image}
                alt={`Tampilan ${project.title}`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full border border-line object-cover object-top"
              />
              <div>
                <h3 className="text-xl font-semibold tracking-tight group-hover:text-accent">{project.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-mute">{project.description}</p>
                <p className="mt-3 font-mono text-xs text-mute">{project.tech.join(' / ')}</p>
              </div>
              <div className="flex items-center gap-4 text-sm md:flex-col md:items-end md:gap-2">
                <span className="font-mono text-mute">{project.year}</span>
                <span className="underline decoration-line underline-offset-4 group-hover:text-accent group-hover:decoration-accent">
                  Buka ↗
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
