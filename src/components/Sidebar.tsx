import { useState, type JSX } from 'react';
import { profile } from '../data/profile';
import { Icon } from './Icon';

export function Sidebar(): JSX.Element {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className={`sidebar ${expanded ? 'is-expanded' : ''}`}>
      <div className="sidebar__top">
        <div className="avatar" aria-hidden={profile.photo ? undefined : 'true'}>
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={560}
              height={560}
              // Above the fold on every page — never defer it.
              fetchPriority="high"
              decoding="async"
            />
          ) : (
            <span className="avatar__initials">{profile.initials}</span>
          )}
        </div>

        <div className="sidebar__identity">
          <h1 className="sidebar__name">{profile.name}</h1>
          <p className="sidebar__chips">
            {profile.identity.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </p>
          <p className="sidebar__tagline">{profile.tagline}</p>
        </div>

        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls="sidebar-details"
        >
          <span>{expanded ? 'Hide details' : 'Show details'}</span>
          <Icon name={expanded ? 'close' : 'menu'} size={16} />
        </button>
      </div>

      <div className="sidebar__details" id="sidebar-details">
        <hr className="sidebar__rule" />

        <ul className="contact-list">
          {profile.contact.map((item) => (
            <li key={item.id} className="contact-list__item">
              <span className="contact-list__icon" aria-hidden="true">
                <Icon name={item.icon} size={19} />
              </span>
              <span className="contact-list__body">
                <span className="contact-list__label">{item.label}</span>
                {item.href && !item.placeholder ? (
                  <a
                    className="contact-list__value"
                    href={item.href}
                    {...(item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span
                    className={`contact-list__value ${item.placeholder ? 'is-placeholder' : ''}`}
                    title={item.placeholder ? 'Placeholder — awaiting verified detail' : undefined}
                  >
                    {item.value}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        {/* Rendered only when real, verified URLs exist in src/data/profile.ts */}
        {profile.socials.length > 0 && (
          <ul className="social-list" aria-label="Profiles">
            {profile.socials.map((social) => (
              <li key={social.id}>
                <a href={social.url} target="_blank" rel="noreferrer noopener" aria-label={social.label}>
                  <Icon name={social.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
