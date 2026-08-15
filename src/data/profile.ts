import type { Profile } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * PROFILE / CONTACT
 *
 * Nothing here is invented. Items marked `placeholder: true` are waiting for
 * real information — replace the `value`, delete the `placeholder` flag, and
 * add an `href` when the verified detail is available.
 *
 * `socials` is intentionally EMPTY: no verified profile URLs were supplied.
 * Add entries only when the real URLs are known — the sidebar hides the block
 * entirely while the list is empty.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const profile: Profile = {
  name: 'Sanjida Akter',
  // No formal job title has been supplied — this is a field identity, not a title.
  identity: ['AI', 'Public Health', 'Data Science'],
  tagline: 'Research • Technology • Social Impact',
  initials: 'SA',
  // Real portrait, cropped square by scripts/optimize-profile.mjs from the
  // supplied headshot. `initials` stays as the fallback if this is ever
  // cleared. BASE_URL keeps the path correct when the site is served from a
  // repository subpath rather than the domain root.
  photo: `${import.meta.env.BASE_URL}profile/sanjida-akter.webp`,
  contact: [
    {
      id: 'email',
      label: 'Email',
      value: 'sanjidaaaakter20@gmail.com',
      icon: 'mail',
      href: 'mailto:sanjidaaaakter20@gmail.com',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '+880 1334-744284',
      icon: 'phone',
      href: 'tel:+8801334744284',
    },
    {
      id: 'location',
      label: 'Location',
      value: 'Pabna, Bangladesh',
      icon: 'pin',
      href: 'https://www.google.com/maps/search/?api=1&query=Pabna%2C%20Bangladesh',
      external: true,
    },
    {
      id: 'focus',
      label: 'Focus',
      value: 'AI for public health',
      icon: 'compass',
    },
    {
      id: 'availability',
      label: 'Open to',
      value: 'Research & collaboration',
      icon: 'handshake',
    },
  ],
  socials: [],
};
