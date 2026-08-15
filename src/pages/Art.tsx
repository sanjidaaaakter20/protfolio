import { useCallback, useState, type JSX } from 'react';
import { artRecognition, artworks } from '../data/art';
import { allGalleryWorks, artCategories } from '../data/artGallery';
import { ArtGallery } from '../components/ArtGallery';
import { Icon } from '../components/Icon';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';
import type { GalleryArtwork } from '../data/types';

export function Art(): JSX.Element {
  /**
   * One viewer for the whole page, indexing the flat list, so the arrows carry
   * on across category boundaries instead of dead-ending at each grid.
   */
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = useCallback((work: GalleryArtwork) => {
    setOpenIndex(allGalleryWorks.findIndex((candidate) => candidate.id === work.id));
  }, []);

  return (
    <article className="page-body">
      <SectionTitle
        as="h1"
        title="Art"
        id="page-title"
        lead="Paint, paper and photographs — alongside mural and published work made at scale and in public."
      />

      <Reveal as="section" className="art-index" aria-label="Jump to a gallery">
        <ul>
          {artCategories.map((category) => (
            <li key={category.id}>
              <a href={`#${category.id}`}>
                <Icon name={category.icon} size={15} aria-hidden="true" />
                <span>{category.label}</span>
                <span className="art-index__count">{category.works.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      {artCategories.map((category) => (
        <ArtGallery key={category.id} category={category} onOpen={open} />
      ))}

      <section aria-labelledby="public-work-heading">
        <SectionTitle
          title="Public & published work"
          id="public-work-heading"
          lead="Work made for walls and for print, recorded here from the supplied account rather than from images."
        />
        <ul className="card-grid card-grid--art">
          {artworks.map((artwork, index) => (
            <Reveal as="li" key={artwork.id} delay={Math.min(index * 60, 200)}>
              <article className="art-card">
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

      <Lightbox
        works={allGalleryWorks}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </article>
  );
}
