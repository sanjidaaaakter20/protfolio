import type { JSX } from 'react';
import { artIntro, artRecognition, artworks } from '../data/art';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';

export function Art(): JSX.Element {
  return (
    <article className="page-body">
      <SectionTitle
        as="h1"
        title="Art"
        id="page-title"
        lead="Mural, graffiti and published youth artwork — visual work made at scale and in public."
      />

      <Reveal className="research-feature">
        <p className="research-feature__eyebrow">
          <Icon name="palette" size={15} aria-hidden="true" /> {artIntro.eyebrow}
        </p>
        <h2 className="research-feature__title">{artIntro.headline}</h2>
        <p className="research-feature__byline">{artIntro.org}</p>
        <p className="research-feature__summary">{artIntro.summary}</p>

        <ul className="research-feature__facts">
          {artIntro.facts.map((fact) => (
            <li key={fact.label}>
              <span className="research-feature__fact-value">{fact.value}</span>
              <span className="research-feature__fact-label">{fact.label}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <section aria-labelledby="gallery-heading">
        <SectionTitle title="Gallery" id="gallery-heading" />
        <ul className="card-grid card-grid--art">
          {artworks.map((artwork, index) => (
            <Reveal as="li" key={artwork.id} delay={Math.min(index * 60, 200)}>
              <article className="art-card">
                {artwork.image ? (
                  <figure className="art-card__media">
                    <img src={artwork.image} alt={artwork.alt ?? artwork.title} loading="lazy" />
                  </figure>
                ) : (
                  /* Deliberate empty slot — no stand-in imagery is shown as Sanjida's work. */
                  <div className="art-card__media art-card__media--empty">
                    <Icon name="image" size={26} aria-hidden="true" />
                    <span>Artwork image to be added</span>
                  </div>
                )}

                <div className="art-card__body">
                  <p className="art-card__medium">{artwork.medium}</p>
                  <h3>{artwork.title}</h3>
                  {artwork.org ? <p className="art-card__org">{artwork.org}</p> : null}
                  <p className="art-card__description">{artwork.description}</p>
                  {artwork.year ? <p className="art-card__year">{artwork.year}</p> : null}
                  {artwork.achievement ? (
                    <p className="art-card__achievement">
                      <Icon name="spark" size={15} aria-hidden="true" />
                      <span>{artwork.achievement}</span>
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recognition-heading">
        <SectionTitle title="Recognition" id="recognition-heading" />
        <Reveal>
          <ul className="focus-grid">
            {artRecognition.map((item) => (
              <li key={item}>
                <Icon name="check" size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </article>
  );
}
