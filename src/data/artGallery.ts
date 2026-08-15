import type { ArtCategory, GalleryArtwork } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ART GALLERY
 *
 * The three supplied folders of real artwork, processed into WebP by
 * scripts/optimize-art.mjs. Slugs here must match the manifest in that script.
 *
 * Every title, description and alt string is written from what is actually
 * visible in the image. Nothing about dates, places, prizes, sitters or
 * technique is asserted, because none of that was supplied with the files.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Public assets need the Vite base prefix to survive the /Sanjida-Portfolio/ subpath. */
const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

interface WorkSeed extends Omit<GalleryArtwork, 'thumb' | 'full'> {
  slug: string;
}

/** Expands a slug into both rendition URLs so no path is written out twice. */
function work(category: string, { slug, ...rest }: WorkSeed): GalleryArtwork {
  return {
    ...rest,
    thumb: asset(`art/${category}/${slug}-sm.webp`),
    full: asset(`art/${category}/${slug}.webp`),
  };
}

const acrylic: WorkSeed[] = [
  {
    slug: 'mountain-cottage-impasto',
    id: 'valley-cottage',
    title: 'Cottage in the Valley',
    description:
      'Thick, knife-laid strokes build a summer valley — one tall tree, a red-roofed cottage, and snow ridges banked under stacked cloud.',
    alt: 'Acrylic landscape in heavy impasto: a tall leafy tree beside a small red-roofed cottage, with snow-capped mountains and towering white clouds behind',
    width: 736,
    height: 1308,
    // Very tall source; sitting the crop low keeps the cottage and meadow in frame.
    focus: 'center 60%',
  },
  {
    slug: 'sunflowers-swirling-night',
    id: 'sunflowers-at-night',
    title: 'Sunflowers at Night',
    description:
      'Sunflowers held against a churning night sky, warm yellows pressed hard into cool spiralling blues.',
    alt: 'Acrylic painting of sunflowers in the foreground against a swirling deep-blue night sky with a crescent moon and stars',
    width: 530,
    height: 707,
    focus: 'center 45%',
  },
  {
    slug: 'farmhouse-canvas-in-hand',
    id: 'farmhouse-study',
    title: 'Farmhouse Study',
    description:
      'A finished canvas held up in daylight — farmhouse, fence line and dirt track under a gathering sky.',
    alt: 'A hand holding a small acrylic canvas outdoors; the painting shows a red-roofed farmhouse, a wooden fence and a dirt path under a clouded blue sky',
    width: 736,
    height: 981,
  },
  {
    slug: 'alpine-lake-at-sunset',
    id: 'peak-and-still-water',
    title: 'Peak and Still Water',
    description:
      'A grey peak set between evergreens, with the sunset sky and the blossom on the bank repeated in the water below.',
    alt: 'Acrylic painting of a grey mountain peak above a still lake, framed by evergreens and pink blossom, under an orange and violet sunset sky',
    width: 736,
    height: 981,
  },
];

const watercolor: WorkSeed[] = [
  {
    slug: 'palm-climber-riverside',
    id: 'the-climb',
    title: 'The Climb',
    description:
      'Wet washes and quick, dry brushwork catch a climber part-way up the palm, clay pots hanging from the trunk.',
    alt: 'Watercolour painting of a man climbing a palm tree with clay pots tied to it, beside a curving village path, green fields and a misty sky',
    width: 736,
    height: 934,
  },
  {
    slug: 'lakeside-cabin-and-boat',
    id: 'cabin-at-the-waters-edge',
    title: "Cabin at the Water's Edge",
    description:
      'Layered greens and a pale, thin wash of water, anchored by a timber cabin and a blue rowing boat pulled up on the bank.',
    alt: 'Watercolour painting of a timber cabin among pines at a lake shore, with a blue rowing boat moored on the grassy bank',
    width: 736,
    height: 981,
    focus: 'center 55%',
  },
];

const photography: WorkSeed[] = [
  {
    slug: 'still-lake-reflections',
    id: 'still-water',
    title: 'Still Water',
    description:
      'Green water holding the tree line almost whole, with a stand of reeds breaking the surface in the middle distance.',
    alt: 'Photograph of a calm lake mirroring a green tree line and blue sky, with pale reeds growing out of the water in the middle distance',
    width: 1050,
    height: 1400,
  },
  {
    slug: 'sunrays-over-the-fields',
    id: 'light-through-cloud',
    title: 'Light Through Cloud',
    description:
      'Shafts of light forced through a heavy evening cloud bank, the fields and the road below left in shadow.',
    alt: 'Photograph of golden sunbeams breaking through dark evening storm clouds above flat green fields and a roadside path',
    width: 1050,
    height: 1400,
    focus: 'center 45%',
  },
  {
    slug: 'canopy-against-cirrus',
    id: 'looking-up',
    title: 'Looking Up',
    description:
      'Shot straight upward: a dark mass of leaves anchoring one corner, the rest given over to drifting cirrus.',
    alt: 'Photograph looking straight up at a dark green tree canopy in the upper corner, against a pale blue sky streaked with wispy cirrus cloud',
    width: 832,
    height: 827,
    focus: '40% center',
  },
  {
    slug: 'boat-on-a-morning-river',
    id: 'morning-crossing',
    title: 'Morning Crossing',
    description:
      'A wooden prow held in the near dark, pointed along a track of broken sunlight running across the river.',
    alt: 'Backlit photograph of the prow of a wooden boat on a river, with sunlight scattering in bright flecks across the water toward a distant tree line',
    width: 823,
    height: 820,
    focus: '50% 55%',
  },
  {
    slug: 'leap-into-the-lake',
    id: 'the-leap',
    title: 'The Leap',
    description:
      'A jump caught mid-air over open water, the splash already breaking underneath, beneath a low bank of storm cloud.',
    alt: 'Photograph of a boy leaping over a wide lake with a splash rising below him, under heavy grey storm clouds',
    width: 811,
    height: 808,
    focus: '45% center',
  },
  {
    slug: 'rickshaw-under-a-crescent',
    id: 'crescent-over-the-street',
    title: 'Crescent Over the Street',
    description:
      'Wet asphalt, shopfront light and a thin crescent moon over an auto-rickshaw waiting beside the flyover.',
    alt: 'Night photograph of a red auto-rickshaw on a rain-slicked street beneath a raised flyover, with a thin crescent moon in the dark sky',
    width: 669,
    height: 838,
  },
  {
    slug: 'cold-bottle-monochrome',
    id: 'cold-bottle',
    title: 'Cold Bottle',
    description:
      'Condensation held in close focus from below, one red kept while the sky behind is drained to grey.',
    alt: 'Close-up photograph shot from below of a chilled bottle beaded with condensation, its red label the only colour against a monochrome cloudy sky',
    width: 829,
    height: 828,
    focus: '50% 45%',
  },
];

export const artCategories: ArtCategory[] = [
  {
    id: 'acrylic',
    label: 'Acrylic',
    eyebrow: 'On canvas',
    icon: 'brush',
    blurb: 'Landscape work in acrylic — built up in opaque layers, with the brush and knife marks left visible.',
    works: acrylic.map((seed) => work('acrylic', seed)),
  },
  {
    id: 'watercolor',
    label: 'Watercolor',
    eyebrow: 'On paper',
    icon: 'droplet',
    blurb: 'Wet-in-wet washes left to settle, with detail drawn back in once the paper has dried.',
    works: watercolor.map((seed) => work('watercolor', seed)),
  },
  {
    id: 'photography',
    label: 'Photography',
    eyebrow: 'From life',
    icon: 'camera',
    blurb: 'Light, weather and everyday movement — mostly water, sky and the street at either end of the day.',
    works: photography.map((seed) => work('photography', seed)),
  },
];

/** Flat list in display order — the lightbox steps through this. */
export const allGalleryWorks: GalleryArtwork[] = artCategories.flatMap((category) => category.works);
