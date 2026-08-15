import { useCallback, useState, type JSX } from 'react';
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
        lead="Acrylic on canvas, watercolour on paper, and photographs from life."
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

      <Lightbox
        works={allGalleryWorks}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </article>
  );
}
