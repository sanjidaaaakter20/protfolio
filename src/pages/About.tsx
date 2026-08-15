import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import { aboutIntro, highlights, researchFocus, stats } from '../data/about';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';

export function About(): JSX.Element {
  return (
    <article className="page-body">
      <SectionTitle as="h1" title="About" id="page-title" />

      <Reveal className="hero">
        <p className="hero__eyebrow">{aboutIntro.eyebrow}</p>
        <h2 className="hero__headline">{aboutIntro.headline}</h2>
        <p className="hero__lede">{aboutIntro.lede}</p>
        <div className="hero__actions">
          <Link className="btn btn--accent" to="/resume">
            View résumé <Icon name="arrowRight" size={16} />
          </Link>
          <Link className="btn btn--ghost" to="/portfolio">
            Explore work <Icon name="layers" size={16} />
          </Link>
        </div>
      </Reveal>

      <Reveal className="stat-strip" delay={60}>
        <h2 className="sr-only">Selected results</h2>
        <ul>
          {stats.map((stat) => (
            <li key={stat.label}>
              <span className="stat-strip__value">{stat.value}</span>
              <span className="stat-strip__label">{stat.label}</span>
              {stat.note ? <span className="stat-strip__note">{stat.note}</span> : null}
            </li>
          ))}
        </ul>
      </Reveal>

      <section className="prose" aria-label="Introduction">
        {aboutIntro.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 24)} delay={index * 50}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="research-focus">
        <SectionTitle title="Research Focus" id="research-focus" />
        <Reveal>
          <ul className="focus-grid">
            {researchFocus.map((focus) => (
              <li key={focus}>
                <Icon name="check" size={15} aria-hidden="true" />
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="what-i-do">
        <SectionTitle
          title="What I Do"
          id="what-i-do"
          lead="Six areas where my research, technical and leadership work overlap."
        />
        <ul className="card-grid">
          {highlights.map((highlight, index) => (
            <Reveal as="li" key={highlight.id} delay={Math.min(index * 55, 220)}>
              <div className="info-card">
                <span className="info-card__icon" aria-hidden="true">
                  <Icon name={highlight.icon} size={20} />
                </span>
                <h3>{highlight.title}</h3>
                <p>{highlight.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </article>
  );
}
