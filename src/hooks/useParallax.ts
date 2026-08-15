import { useEffect, useRef, type RefObject } from 'react';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * PARALLAX
 *
 * Every registered element shares ONE rAF loop and ONE IntersectionObserver,
 * so a page with thirty layers still costs a single scroll handler.
 *
 * Each frame runs in two passes — read every rect, then write every value — so
 * the browser computes layout once instead of thrashing between reads and
 * writes. The only thing written is a custom property (`--parallax-y`); the CSS
 * feeds it into a `translate3d`, so nothing but compositing is invalidated.
 *
 * Off-screen elements are skipped entirely, and `will-change` is applied only
 * while an element is actually in view rather than promoting every layer for
 * the lifetime of the page.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const PROP = '--parallax-y';
const LIVE_CLASS = 'is-parallax-live';

interface Entry {
  /** Peak travel in px at the viewport edges, before intensity scaling. */
  speed: number;
  visible: boolean;
}

const registry = new Map<HTMLElement, Entry>();

let observer: IntersectionObserver | null = null;
let frame = 0;
let bound = false;

/** Global multiplier — dialled back on small screens, zeroed for reduced motion. */
let intensity = 1;
let mobileQuery: MediaQueryList | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function syncIntensity(): void {
  // Phones do less work and have less vertical room, so the travel is softened.
  intensity = mobileQuery?.matches ? 0.45 : 1;
}

function apply(): void {
  frame = 0;
  const viewport = window.innerHeight || 1;
  const half = viewport / 2;
  const writes: Array<[HTMLElement, number]> = [];

  // Pass 1 — read only.
  for (const [el, entry] of registry) {
    if (!entry.visible) continue;
    const rect = el.getBoundingClientRect();
    const centre = rect.top + rect.height / 2;
    /*
     * +1 when the element's centre sits at the bottom of the viewport, -1 at
     * the top. Multiplying by `speed` makes the layer trail the scroll on the
     * way in and lead it on the way out — a negative speed inverts that, which
     * is what gives the image inside a card its opposing drift.
     */
    const progress = Math.max(-1.25, Math.min(1.25, (centre - half) / half));
    writes.push([el, progress * entry.speed * intensity]);
  }

  // Pass 2 — write only.
  for (const [el, y] of writes) {
    el.style.setProperty(PROP, `${y.toFixed(2)}px`);
  }
}

function schedule(): void {
  if (frame) return;
  frame = requestAnimationFrame(apply);
}

function bind(): void {
  if (bound) return;
  bound = true;

  mobileQuery = window.matchMedia('(max-width: 699px)');
  syncIntensity();
  mobileQuery.addEventListener('change', onMediaChange);

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
}

function unbind(): void {
  if (!bound) return;
  bound = false;

  mobileQuery?.removeEventListener('change', onMediaChange);
  mobileQuery = null;

  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);

  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

function onMediaChange(): void {
  syncIntensity();
  schedule();
}

function ensureObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const record of entries) {
        const el = record.target as HTMLElement;
        const entry = registry.get(el);
        if (!entry) continue;

        entry.visible = record.isIntersecting;
        el.classList.toggle(LIVE_CLASS, record.isIntersecting);

        // Settle the layer back to rest so it is not frozen mid-travel.
        if (!record.isIntersecting) el.style.setProperty(PROP, '0px');
      }
      schedule();
    },
    // A generous margin starts the layer moving just before it is on screen.
    { rootMargin: '20% 0px' },
  );
  return observer;
}

function register(el: HTMLElement, speed: number): void {
  bind();
  registry.set(el, { speed, visible: false });
  ensureObserver().observe(el);
  schedule();
}

function unregister(el: HTMLElement): void {
  observer?.unobserve(el);
  registry.delete(el);
  el.style.removeProperty(PROP);
  el.classList.remove(LIVE_CLASS);

  if (registry.size === 0) {
    observer?.disconnect();
    observer = null;
    unbind();
  }
}

/**
 * Drives `--parallax-y` on the returned element.
 *
 * @param speed Peak travel in px. Positive trails the scroll, negative leads it.
 *              Keep it small — 8–30px reads as depth, more reads as a gimmick.
 */
export function useParallax<T extends HTMLElement>(speed: number): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    // Reduced motion opts out completely; the CSS fade still runs.
    if (!el || speed === 0 || prefersReducedMotion()) return;

    register(el, speed);
    return () => unregister(el);
  }, [speed]);

  return ref;
}
