import type { JSX } from 'react';
import type { TimelineGroup } from '../data/types';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

interface TimelineProps {
  groups: TimelineGroup[];
  /**
   * Set false where the surrounding section heading already names the group
   * (Education, Honors) so the label is not repeated.
   */
  showGroupHeadings?: boolean;
}

export function Timeline({ groups, showGroupHeadings = true }: TimelineProps): JSX.Element {
  return (
    <div className="timeline">
      {groups.map((group, groupIndex) => (
        <section
          className="timeline__group"
          key={group.id}
          aria-labelledby={showGroupHeadings ? `tl-${group.id}` : undefined}
          aria-label={showGroupHeadings ? undefined : group.title}
        >
          {showGroupHeadings ? (
            <header className="timeline__group-head">
              <span className="timeline__group-icon" aria-hidden="true">
                <Icon name={group.icon} size={18} />
              </span>
              <h3 id={`tl-${group.id}`}>{group.title}</h3>
            </header>
          ) : null}

          <ol className="timeline__list">
            {group.entries.map((entry, index) => (
              <Reveal
                as="li"
                key={entry.id}
                delay={Math.min(groupIndex * 20 + index * 60, 200)}
                className={`timeline__item ${entry.pending ? 'timeline__item--pending' : ''}`.trim()}
              >
                <div className="timeline__marker" aria-hidden="true" />
                <div className="timeline__content">
                  <h4 className="timeline__role">{entry.role}</h4>
                  {entry.org || entry.meta ? (
                    <p className="timeline__org">
                      {entry.org}
                      {entry.meta ? (
                        <span className="timeline__meta">
                          {entry.org ? ' · ' : ''}
                          {entry.meta}
                        </span>
                      ) : null}
                    </p>
                  ) : null}
                  {entry.period ? <p className="timeline__period">{entry.period}</p> : null}
                  {entry.description ? (
                    <p className="timeline__description">{entry.description}</p>
                  ) : null}
                  {entry.results && entry.results.length > 0 ? (
                    <ul className="tag-row">
                      {entry.results.map((result) => (
                        <li key={result} className="tag tag--accent">
                          {result}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {entry.pending && entry.pending.length > 0 ? (
                    <ul className="tag-row tag-row--tight">
                      {entry.pending.map((field) => (
                        <li key={field} className="tag tag--pending">
                          {field}: to be confirmed
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
