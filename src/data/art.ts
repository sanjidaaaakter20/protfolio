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
 * NO artwork image files were supplied with the project, so every `image` is
 * undefined and each card renders an empty, clearly-labelled slot. To add real
 * work later: drop the file in /public/art/ and set `image` (plus `alt`) here.
 * Do not substitute generated or stock imagery — the slot is deliberate.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const artIntro = {
  eyebrow: 'Mural • Graffiti • Youth art',
  headline: '72 × 19 ft campus mural',
  org: 'Rajshahi Government City College · Kishore Alo Magazine',
  summary:
    'Visual work made at scale and in public — led as a team effort, seen by thousands on campus, and carried further through national television and print.',
  facts: [
    { label: 'Scale', value: '72 × 19 ft' },
    { label: 'Team', value: '8 members' },
    { label: 'Reach', value: '~10,000 viewers' },
    { label: 'Coverage', value: 'BTV feature' },
  ],
};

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
