import React from 'react';
import { profile, skills, tools } from '../data/profile';

const Row = ({ label, children }) => (
  <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
    <dt className="label pt-0.5">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const About = () => (
  <section id="about" className="section">
    <div className="wrap grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Tentang</h2>
        <p className="mt-6 text-lg leading-relaxed">{profile.about}</p>
        <blockquote className="mt-8 border-l-2 border-accent pl-5 leading-relaxed text-mute">
          <p>
            {profile.quoteTitle} {profile.quoteBody}
          </p>
        </blockquote>
      </div>

      <dl className="border-b border-line md:mt-12">
        <Row label="Skill">{skills.join(', ')}</Row>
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
        <Row label="Tanggal lahir">{profile.birthDate}</Row>
        <Row label="Hobi">{profile.hobby}</Row>
      </dl>
    </div>
  </section>
);

export default About;
