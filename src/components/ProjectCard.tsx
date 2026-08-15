import type { JSX } from 'react';
import type { PortfolioItem } from '../data/types';
import { Icon } from './Icon';

interface ProjectCardProps {
  item: PortfolioItem;
}

export function ProjectCard({ item }: ProjectCardProps): JSX.Element {
  return (
    <article className="project-card">
      <div className="project-card__head">
        <span className="project-card__icon" aria-hidden="true">
          <Icon name={item.icon} size={20} />
        </span>
        <div className="project-card__categories">
          {item.categories.map((category) => (
            <span key={category} className="tag tag--quiet">
              {category}
            </span>
          ))}
        </div>
      </div>

      <h3 className="project-card__title">{item.title}</h3>
      <p className="project-card__org">{item.org}</p>
      <p className="project-card__description">{item.description}</p>

      <p className="project-card__result">
        <Icon name="spark" size={15} aria-hidden="true" />
        <span>{item.keyResult}</span>
      </p>

      {item.methods && item.methods.length > 0 ? (
        <ul className="tag-row tag-row--tight">
          {item.methods.map((method) => (
            <li key={method} className="tag">
              {method}
            </li>
          ))}
        </ul>
      ) : null}

      {(item.year || item.status || item.link) && (
        <footer className="project-card__foot">
          <span className="project-card__meta">
            {[item.year, item.status].filter(Boolean).join(' · ')}
          </span>
          {/* Rendered only when a real, public URL is available in the data. */}
          {item.link ? (
            <a className="link-inline" href={item.link} target="_blank" rel="noreferrer noopener">
              View <Icon name="external" size={14} />
            </a>
          ) : null}
        </footer>
      )}
    </article>
  );
}
