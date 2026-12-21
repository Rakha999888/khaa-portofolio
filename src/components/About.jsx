import React from 'react';
import { profile, skills, tools } from '../data/profile';

const Row = ({ label, children }) => (
  <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
    <dt className="label pt-0.5">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <h2 className="h2">About</h2>
      <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <p className="text-xl leading-snug md:text-3xl">{profile.about}</p>
          <blockquote className="mt-10 border-l-4 border-accent pl-6">
            <p className="font-display text-xl font-bold tracking-tight">{profile.quoteTitle}</p>
            <p className="mt-2 leading-relaxed text-mute">{profile.quoteBody}</p>
          </blockquote>
        </div>

        <dl className="self-start border-b border-line">
          <Row label="Skills">{skills.join(', ')}</Row>
          <Row label="Tools">
            {tools.map((t, i) => (
              <React.Fragment key={t.name}>
                {i > 0 && ', '}
                <a href={t.url} target="_blank" rel="noopener noreferrer" className="link">
                  {t.name}
                </a>
              </React.Fragment>
            ))}
          </Row>
          <Row label="Born">{profile.birthDate}</Row>
          <Row label="Hobbies">{profile.hobby}</Row>
          <Row label="Elsewhere">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>,{' '}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </Row>
        </dl>
      </div>
    </div>
  </section>
);

export default About;
