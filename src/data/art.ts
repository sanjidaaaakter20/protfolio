import type { Artwork } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ART
 *
 * Every fact below comes from the supplied record of Sanjida's arts work:
 * team leader / published youth artist at Rajshahi Government City College and
 * Kishore Alo Magazine — an 8-member team, a 72 × 19 ft mural seen by roughly
 * 10,000 viewers, featured on BTV, and published nationally twice.
 *
 * These three entries are the *record* of that work — no photographs of the
 * mural, the graffiti or the printed pages were supplied, so they render as
 * text cards. Do not substitute generated or stock imagery for them.
 *
 * The photographed artwork that WAS supplied (acrylic, watercolour and
 * photography) lives in ./artGallery.ts and renders as the image galleries.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const artworks: Artwork[] = [
  {
    id: 'campus-mural',
    title: '72 × 19 ft Campus Mural',
    medium: 'Mural · wall painting',
    org: 'Rajshahi Government City College',
    description:
      'Led an 8-member team through the design and execution of a large-scale mural, coordinating the layout, division of work and completion across the full 72 × 19 ft wall.',
    achievement: 'Reached ~10,000 viewers · featured on BTV',
  },
  {
    id: 'graffiti',
    title: 'Graffiti & Wall Art',
    medium: 'Graffiti · public wall art',
    description:
      'Public wall art practice alongside the mural work — painting directly onto shared spaces where the audience is whoever passes by.',
  },
  {
    id: 'kishore-alo',
    title: 'Published Youth Artwork',
    medium: 'Illustration · print publication',
    org: 'Kishore Alo Magazine',
    description:
      'Youth artwork selected for national print publication, reaching readers well beyond campus.',
    achievement: 'Published nationally twice',
  },
];

/** Verified recognition only. */
export const artRecognition = [
  'Featured on BTV (Bangladesh Television)',
  'Published nationally twice in Kishore Alo Magazine',
  'Led an 8-member team on a 72 × 19 ft mural',
];
