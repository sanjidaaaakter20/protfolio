import type { JSX } from 'react';
import { profile } from '../data/profile';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';

/** Collaboration invitations — a call to action, not a claim of past work. */
const openTo = [
  'Research collaboration in AI and public health',
  'Data science and machine learning projects',
  'Curriculum, assessment and education research',
  'Speaking, mentorship and teaching',
];

const email = profile.contact.find((item) => item.id === 'email');
const emailIsVerified = Boolean(email && !email.placeholder);

export function Contact(): JSX.Element {
  return (
    <article className="page-body">
      <SectionTitle
        as="h1"
        title="Contact"
        id="page-title"
        lead="For research collaboration, project work, or an introduction."
      />

      <Reveal className="contact-hero">
        <h2>Let’s work on something that matters.</h2>
        <p>
          I’m most interested in work where data and machine learning lead to a decision someone can
          actually act on — in public health, education, or the field.
        </p>
        {emailIsVerified && email ? (
          <a className="btn btn--accent" href={`mailto:${email.value}`}>
            Send an email <Icon name="send" size={16} />
          </a>
        ) : (
          <p className="contact-hero__note">
            <Icon name="mail" size={15} aria-hidden="true" />
            <span>
              A verified contact address has not been published yet. Add it in{' '}
              <code>src/data/profile.ts</code> and this section will link to it automatically.
            </span>
          </p>
        )}
      </Reveal>

      <section aria-labelledby="details-heading">
        <SectionTitle title="Details" id="details-heading" />
        <ul className="card-grid card-grid--three">
          {profile.contact.map((item, index) => (
            <Reveal as="li" key={item.id} delay={index * 55}>
              <div className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon name={item.icon} size={19} />
                </span>
                <p className="contact-card__label">{item.label}</p>
                {item.href && !item.placeholder ? (
                  <a
                    className="contact-card__value"
                    href={item.href}
                    {...(item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {item.value}
                    {item.external ? <Icon name="external" size={13} aria-hidden="true" /> : null}
                  </a>
                ) : (
                  <p className={`contact-card__value ${item.placeholder ? 'is-placeholder' : ''}`}>
                    {item.value}
                  </p>
                )}
                {item.placeholder ? (
                  <p className="contact-card__hint">Awaiting verified detail</p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="open-to-heading">
        <SectionTitle title="Open To" id="open-to-heading" />
        <Reveal>
          <ul className="focus-grid">
            {openTo.map((item) => (
              <li key={item}>
                <Icon name="check" size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Social links appear only when verified URLs exist in src/data/profile.ts */}
      {profile.socials.length > 0 && (
        <section aria-labelledby="profiles-heading">
          <SectionTitle title="Profiles" id="profiles-heading" />
          <Reveal>
            <ul className="tag-row">
              {profile.socials.map((social) => (
                <li key={social.id}>
                  <a
                    className="btn btn--ghost"
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Icon name={social.icon} size={16} /> {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}
    </article>
  );
}
