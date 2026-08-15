import { useCallback, useEffect, useRef, useState, type JSX } from 'react';
import { Icon } from './Icon';
import type { GalleryArtwork } from '../data/types';

interface LightboxProps {
  /** Full ordered list, so the viewer can step through neighbours. */
  works: GalleryArtwork[];
  /** Index of the open artwork, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}

/**
 * Full-image viewer. No dependency — a fixed overlay with a manual focus trap.
 *
 * Behaviour: Escape closes, ←/→ step through the gallery, Tab is cycled inside
 * the dialog, the backdrop closes on click, and focus returns to the thumbnail
 * that opened it (the caller re-focuses; we only restore what we captured).
 * Background scrolling is locked while open.
 */
export function Lightbox({ works, index, onClose, onIndexChange }: LightboxProps): JSX.Element | null {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const work = open ? works[index] : undefined;

  // Swap direction drives the entrance transform, so stepping feels directional.
  const [direction, setDirection] = useState<'none' | 'next' | 'prev'>('none');

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDirection(delta > 0 ? 'next' : 'prev');
      onIndexChange((index + delta + works.length) % works.length);
    },
    [index, onIndexChange, works.length],
  );

  // Remember what had focus before opening so it can be handed back on close.
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => restoreRef.current?.focus?.();
  }, [open]);

  // Lock background scroll, compensating for the scrollbar so nothing shifts.
  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const gap = window.innerWidth - documentElement.clientWidth;
    const previous = { overflow: body.style.overflow, padding: body.style.paddingRight };
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    return () => {
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.padding;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key !== 'Tab') return;

      // Focus trap: keep Tab inside the dialog's own controls.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button');
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, step]);

  if (!open || !work) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} — enlarged view`}
      onClick={(event) => {
        // Only a click on the backdrop itself closes; clicks on the figure do not.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__panel" ref={dialogRef}>
        <div className="lightbox__bar">
          <p className="lightbox__count" aria-live="polite">
            {index + 1} <span aria-hidden="true">/</span>
            <span className="sr-only">of</span> {works.length}
          </p>
          <button type="button" className="lightbox__btn" onClick={onClose} aria-label="Close enlarged view">
            <Icon name="close" size={20} />
          </button>
        </div>

        <figure className="lightbox__figure">
          <img
            // Keying on id restarts the entrance transition on every step.
            key={work.id}
            className={`lightbox__image lightbox__image--${direction}`}
            src={work.full}
            alt={work.alt}
            width={work.width}
            height={work.height}
            decoding="async"
          />
          <figcaption className="lightbox__caption">
            <h2>{work.title}</h2>
            <p>{work.description}</p>
          </figcaption>
        </figure>

        <div className="lightbox__nav">
          <button
            type="button"
            className="lightbox__btn"
            onClick={() => step(-1)}
            aria-label="Previous artwork"
          >
            <Icon name="arrow-left" size={20} />
          </button>
          <button type="button" className="lightbox__btn" onClick={() => step(1)} aria-label="Next artwork">
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
