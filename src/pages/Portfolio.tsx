import { useMemo, useState, type JSX } from 'react';
import { achievements, categories, featuredResearch, portfolioItems } from '../data/portfolio';
import type { PortfolioCategory } from '../data/types';
import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';

type Filter = 'All' | PortfolioCategory;

export function Portfolio(): JSX.Element {
  const [filter, setFilter] = useState<Filter>('All');

  const visible = useMemo(
    () =>
      filter === 'All'
        ? portfolioItems
        : portfolioItems.filter((item) => item.categories.includes(filter)),
    [filter],
  );

  return (
    <article className="page-body">
      <SectionTitle
        as="h1"
        title="Portfolio"
        id="page-title"
        lead="Research, applied AI, data science, technology and leadership work."
      />

      <Reveal className="research-feature">
        <p className="research-feature__eyebrow">
          <Icon name="flask" size={15} aria-hidden="true" /> Recent research
        </p>
        <h2 className="research-feature__title">{featuredResearch.title}</h2>
        <p className="research-feature__byline">
          {featuredResearch.role} · {featuredResearch.org}
        </p>
        <p className="research-feature__summary">{featuredResearch.summary}</p>

        <ul className="research-feature__facts">
          {featuredResearch.facts.map((fact) => (
            <li key={fact.label}>
              <span className="research-feature__fact-value">{fact.value}</span>
              <span className="research-feature__fact-label">{fact.label}</span>
            </li>
          ))}
        </ul>

        <ul className="research-feature__points">
          {featuredResearch.points.map((point) => (
            <li key={point}>
              <Icon name="check" size={14} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <section aria-labelledby="work-heading">
        <SectionTitle title="Selected Work" id="work-heading" />

        <div className="filters" role="group" aria-label="Filter work by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filters__btn ${filter === category ? 'is-active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="filters__status" role="status">
          Showing {visible.length} of {portfolioItems.length} entries
          {filter !== 'All' ? ` in ${filter}` : ''}.
        </p>

        <ul className="card-grid card-grid--projects">
          {visible.map((item, index) => (
            <Reveal as="li" key={item.id} delay={Math.min(index * 45, 200)}>
              <ProjectCard item={item} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="eca-heading">
        <SectionTitle
          title="ECA & Honours"
          id="eca-heading"
          lead="Extracurricular work, stated as outcomes rather than memberships."
        />
        <ul className="card-grid">
          {achievements.map((achievement, index) => (
            <Reveal as="li" key={achievement.id} delay={Math.min(index * 45, 200)}>
              <div className="achievement-card">
                <span className="achievement-card__icon" aria-hidden="true">
                  <Icon name={achievement.icon} size={19} />
                </span>
                <h3>{achievement.title}</h3>
                <p className="achievement-card__org">{achievement.org}</p>
                <p className="achievement-card__outcome">{achievement.outcome}</p>
                <ul className="tag-row tag-row--tight">
                  {achievement.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </article>
  );
}
