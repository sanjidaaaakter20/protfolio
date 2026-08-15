import type { JSX } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useParallax } from '../hooks/useParallax';
import type { ArtCategory, GalleryArtwork } from '../data/types';

/**
 * Parallax depths, in px of peak travel. The layers are deliberately far apart
 * in magnitude — that separation is what reads as depth, not the raw amount.
 * The image drifts against its card so the two never move as one flat plane.
 */
const DEPTH = {
  heading: 10,
  card: 26,
  image: -11,
} as const;

interface ArtTileProps {
  art: GalleryArtwork;
  index: number;
  onOpen: (work: GalleryArtwork) => void;
}

function ArtTile({ art, index, onOpen }: ArtTileProps): JSX.Element {
  const cardRef = useParallax<HTMLElement>(DEPTH.card);
  const imageRef = useParallax<HTMLSpanElement>(DEPTH.image);

  return (
    // Stagger repeats every four tiles so no card in a row shares a start time.
    <Reveal
      as="li"
      className={`art-grid__item art-grid__item--drift-${index % 4}`}
      delay={(index % 4) * 90}
    >
      <figure className="art-tile" ref={cardRef}>
        <button
          type="button"
          className="art-tile__trigger"
          onClick={() => onOpen(art)}
          aria-label={`View ${art.title} at full size`}
        >
          {/* Own layer so the scroll drift never fights the hover transition. */}
          <span className="art-tile__plane" ref={imageRef}>
            <img
              className="art-tile__image"
              src={art.thumb}
              alt={art.alt}
              loading="lazy"
              decoding="async"
              width={art.width}
              height={art.height}
              style={art.focus ? { objectPosition: art.focus } : undefined}
            />
          </span>
          <span className="art-tile__veil" aria-hidden="true" />
          <span className="art-tile__cue" aria-hidden="true">
            <Icon name="expand" size={16} />
          </span>
        </button>

        <figcaption className="art-tile__caption">
          <h3>{art.title}</h3>
          <p>{art.description}</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}

interface ArtGalleryProps {
  category: ArtCategory;
  /** Opens the shared viewer on this artwork. */
  onOpen: (work: GalleryArtwork) => void;
}

/**
 * One category of the gallery: a heading block and a grid of image tiles.
 *
 * Tiles crop to a single 4:5 frame so the three categories read as one body of
 * work rather than three grids. Each artwork carries its own `focus`
 * (object-position) where a centred crop would cut the subject, and the
 * lightbox always shows the uncropped image.
 *
 * The title and description sit under the image, never inside a hover-only
 * overlay, so nothing is hidden from touch or assistive tech.
 */
export function ArtGallery({ category, onOpen }: ArtGalleryProps): JSX.Element {
  const headingId = `art-${category.id}-heading`;
  const headRef = useParallax<HTMLDivElement>(DEPTH.heading);

  return (
    <section className="art-section" id={category.id} aria-labelledby={headingId}>
      <Reveal className="art-section__head">
        <div className="art-section__head-inner" ref={headRef}>
          <p className="art-section__eyebrow">
            <Icon name={category.icon} size={15} aria-hidden="true" />
            {category.eyebrow}
          </p>
          <h2 id={headingId}>{category.label}</h2>
          <span className="art-section__rule" aria-hidden="true" />
          <p className="art-section__blurb">{category.blurb}</p>
          <p className="art-section__count">
            {category.works.length} {category.works.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </Reveal>

      <ul className="art-grid">
        {category.works.map((art, i) => (
          <ArtTile key={art.id} art={art} index={i} onOpen={onOpen} />
        ))}
      </ul>
    </section>
  );
}
