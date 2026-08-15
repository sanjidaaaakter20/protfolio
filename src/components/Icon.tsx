import type { JSX, SVGProps } from 'react';

/**
 * Single stroke-based icon set (24×24, 1.6 stroke) so every icon on the site
 * shares one visual weight. Add new glyphs to `glyphs` — the union type updates
 * automatically and consuming data files get autocomplete.
 */
const glyphs = {
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 8.15 5.4a1.5 1.5 0 0 0 1.7 0L21 7" />
    </>
  ),
  phone: (
    <path d="M7.7 3.5H5.2a2 2 0 0 0-2 2.2 16.4 16.4 0 0 0 15.1 15.1 2 2 0 0 0 2.2-2v-2.5a1.4 1.4 0 0 0-1.2-1.4l-2.6-.4a1.4 1.4 0 0 0-1.4.7l-.7 1.2a12.6 12.6 0 0 1-6-6l1.2-.7a1.4 1.4 0 0 0 .7-1.4l-.4-2.6a1.4 1.4 0 0 0-1.4-1.2Z" />
  ),
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.4" />
      <circle cx="8.6" cy="9.8" r="1.7" />
      <path d="m3.6 17.4 4.6-4.3a2 2 0 0 1 2.7 0l3.4 3.2" />
      <path d="m13.2 13.6 2-1.8a2 2 0 0 1 2.7 0l2.5 2.3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s-7-5.9-7-11.2a7 7 0 1 1 14 0c0 5.3-7 11.2-7 11.2Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1Z" />
    </>
  ),
  handshake: (
    <>
      <path d="M9 12.5 7 14.5a1.8 1.8 0 0 0 2.6 2.6l.6-.6.9.9a1.8 1.8 0 0 0 2.6-2.6" />
      <path d="M3 8.5h3l3.2-2.1a2 2 0 0 1 2.1-.1L15 8.5H21" />
      <path d="M18 8.5v7.2M6 8.5v7.2" />
    </>
  ),
  flask: (
    <>
      <path d="M9.5 3h5" />
      <path d="M10.5 3v6.3L5.3 18.6A2 2 0 0 0 7 21.6h10a2 2 0 0 0 1.7-3l-5.2-9.3V3" />
      <path d="M7.8 15.2h8.4" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M7 20.5v-6M12 20.5V8M17 20.5v-9" />
    </>
  ),
  cpu: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <rect x="10" y="10" width="4" height="4" rx="1" />
      <path d="M10 3.5v3M14 3.5v3M10 17.5v3M14 17.5v3M3.5 10h3M3.5 14h3M17.5 10h3M17.5 14h3" />
    </>
  ),
  heart: (
    <path d="M12 20.3s-7.6-4.6-7.6-10A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.6 2.9c0 5.4-7.6 10-7.6 10Z" />
  ),
  book: (
    <>
      <path d="M4 4.5h5a3 3 0 0 1 3 3v12a2.4 2.4 0 0 0-2.4-2.4H4Z" />
      <path d="M20 4.5h-5a3 3 0 0 0-3 3v12a2.4 2.4 0 0 1 2.4-2.4H20Z" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="2.8" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 18v3.2M9 21.2h6" />
    </>
  ),
  pulse: <path d="M2.5 12.5h4l2.8-7.5 4.4 14 2.6-6.5h5.2" />,
  briefcase: (
    <>
      <rect x="2.8" y="7" width="18.4" height="13" rx="2.2" />
      <path d="M8.8 7V5.6A1.8 1.8 0 0 1 10.6 4h2.8a1.8 1.8 0 0 1 1.8 1.6V7" />
      <path d="M2.8 12.5h18.4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.2 9.5h17.6M3.2 14.5h17.6" />
      <path d="M12 3c2.4 2.6 3.6 5.6 3.6 9S14.4 18.4 12 21c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3Z" />
    </>
  ),
  quill: (
    <>
      <path d="M20.5 3.5c-8 .8-12.4 4.4-13.6 9.6L5.2 18.8" />
      <path d="M20.5 3.5c.6 6.6-2.4 11-9 12l-3.3.4" />
      <path d="M3.5 20.5 6 18" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3.2a8.8 8.8 0 0 0 0 17.6c1.4 0 2-1 2-1.9 0-1.4-1.2-1.7-1.2-2.9 0-.9.7-1.5 1.7-1.5h1.8a4.9 4.9 0 0 0 4.5-5.1c0-3.5-3.9-6.2-8.8-6.2Z" />
      <circle cx="8" cy="10.5" r="1" />
      <circle cx="12" cy="7.6" r="1" />
      <circle cx="16" cy="10" r="1" />
    </>
  ),
  music: (
    <>
      <path d="M9.5 18V5.5l11-2V16" />
      <circle cx="6.6" cy="18" r="2.9" />
      <circle cx="17.6" cy="16" r="2.9" />
    </>
  ),
  graduation: (
    <>
      <path d="m2.5 8.5 9.5-4.3 9.5 4.3-9.5 4.3Z" />
      <path d="M6.8 10.5v5.2c0 1.7 2.3 3 5.2 3s5.2-1.3 5.2-3v-5.2" />
      <path d="M21.2 8.8v5.4" />
    </>
  ),
  trophy: (
    <>
      <path d="M7.5 3.5h9v6a4.5 4.5 0 0 1-9 0Z" />
      <path d="M7.5 5.5H5a2 2 0 0 0 0 4h2.6M16.5 5.5H19a2 2 0 0 1 0 4h-2.6" />
      <path d="M12 14v3.2M8.6 20.5h6.8a3.4 3.4 0 0 0-3.4-3.3 3.4 3.4 0 0 0-3.4 3.3Z" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  external: (
    <>
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5 11 13" />
      <path d="M18.5 14.5v4a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h4" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  spark: (
    <path d="M12 3.2 13.9 9 20 10.9 13.9 12.8 12 18.6 10.1 12.8 4 10.9 10.1 9Z" />
  ),
  send: (
    <>
      <path d="M21 3.5 10.5 14" />
      <path d="M21 3.5 14.4 21l-3.9-7-7-3.9Z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5Z" />
      <path d="m3.5 12.2 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.7 8.5 4.5 8.5-4.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  brush: (
    <>
      <path d="M20.3 3.7a2.4 2.4 0 0 0-3.4 0l-7.2 7.2 3.4 3.4 7.2-7.2a2.4 2.4 0 0 0 0-3.4Z" />
      <path d="M9.7 10.9c-1.9.5-3.2 1.7-3.7 3.4-.4 1.4-1 2.2-2.5 2.7 1.2 1.6 3 2.5 4.8 2.3 2.3-.3 4-2 4.1-4.3 0-.6-.1-1.1-.3-1.6" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3.2s6 6 6 9.9a6 6 0 0 1-12 0c0-3.9 6-9.9 6-9.9Z" />
      <path d="M9 13.6a3 3 0 0 0 3 3" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8.6A2.1 2.1 0 0 1 5.1 6.5h1.8l1.3-2.1h5.6l1.3 2.1h1.8A2.1 2.1 0 0 1 21 8.6v8.3a2.1 2.1 0 0 1-2.1 2.1H5.1A2.1 2.1 0 0 1 3 16.9Z" />
      <circle cx="12" cy="12.4" r="3.6" />
    </>
  ),
  expand: <path d="M9 3.5H3.5V9M15 3.5h5.5V9M9 20.5H3.5V15M15 20.5h5.5V15" />,
  'arrow-left': <path d="M19 12H5m0 0 6.5-6.5M5 12l6.5 6.5" />,
  'arrow-right': <path d="M5 12h14m0 0-6.5-6.5M19 12l-6.5 6.5" />,
} as const;

export type IconName = keyof typeof glyphs;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, ...rest }: IconProps): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyphs[name]}
    </svg>
  );
}
