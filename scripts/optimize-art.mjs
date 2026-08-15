/**
 * Art image pipeline — source photos/scans → web-ready WebP in /public/art.
 *
 * Sources live outside the app in "Art section/" (the raw drop folder, kept out
 * of the bundle). Each entry below maps one source file to a stable slug so the
 * data file and the emitted asset never drift apart.
 *
 * Two renditions per artwork:
 *   <slug>-sm.webp  — grid card (max 720px wide)
 *   <slug>.webp     — lightbox / full view (max 1400px long edge)
 *
 * The sources are already lossy JPEGs, so re-encoding at a high quality mostly
 * spends bytes preserving JPEG artefacts. Quality is tuned to land under the
 * source file size while staying visually clean at the sizes actually shown.
 *
 * Sharp is only needed to (re)generate images, never to build or deploy, so it
 * is intentionally NOT a package.json dependency — CI does not pay for it.
 *
 *   npm install --no-save sharp
 *   node scripts/optimize-art.mjs
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'Art section');
const OUT = join(root, 'public', 'art');

const GRID_WIDTH = 720;
const FULL_MAX = 1400;

/** source file (relative to "Art section") → output slug, per category. */
const manifest = {
  acrylic: {
    dir: 'Acrylic',
    files: {
      'acrylic 1.jpg': 'mountain-cottage-impasto',
      'acrylic 2.jpg': 'sunflowers-swirling-night',
      'Acrylic 3.jpg': 'farmhouse-canvas-in-hand',
      'Acrylic 4.jpg': 'alpine-lake-at-sunset',
    },
  },
  watercolor: {
    dir: 'Water color',
    files: {
      'water color 1.jpg': 'palm-climber-riverside',
      'water color 2.jpg': 'lakeside-cabin-and-boat',
    },
  },
  photography: {
    dir: 'Photography',
    files: {
      'photo graphy.jpg': 'still-lake-reflections',
      'photo 2.jpg': 'sunrays-over-the-fields',
      'photo 3.jpg': 'canopy-against-cirrus',
      'photo 4.jpg': 'boat-on-a-morning-river',
      'photo 5.jpg': 'leap-into-the-lake',
      'photo 6.jpg': 'rickshaw-under-a-crescent',
      'photo 7.jpg': 'cold-bottle-monochrome',
    },
  },
};

/** Every image sharp could not decode, reported at the end rather than thrown. */
const failures = [];
const rows = [];

for (const [category, { dir, files }] of Object.entries(manifest)) {
  const outDir = join(OUT, category);
  await mkdir(outDir, { recursive: true });

  // Guard against a source file being renamed without updating the manifest.
  const present = new Set(await readdir(join(SRC, dir)));
  for (const name of Object.keys(files)) {
    if (!present.has(name)) failures.push(`${dir}/${name} — listed in manifest but missing on disk`);
  }
  for (const name of present) {
    if (!(name in files) && /\.(jpe?g|png|webp|tiff?)$/i.test(name)) {
      failures.push(`${dir}/${name} — on disk but not in manifest (not published)`);
    }
  }

  for (const [name, slug] of Object.entries(files)) {
    const from = join(SRC, dir, name);
    try {
      const image = sharp(from, { failOn: 'error' }).rotate(); // honour EXIF orientation
      const { width, height } = await image.metadata();

      await image
        .clone()
        .resize({ width: Math.min(width, GRID_WIDTH), withoutEnlargement: true })
        .webp({ quality: 70, effort: 6, smartSubsample: true })
        .toFile(join(outDir, `${slug}-sm.webp`));

      await image
        .clone()
        .resize({
          width: FULL_MAX,
          height: FULL_MAX,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 76, effort: 6, smartSubsample: true })
        .toFile(join(outDir, `${slug}.webp`));

      const smBytes = (await stat(join(outDir, `${slug}-sm.webp`))).size;
      const fullBytes = (await stat(join(outDir, `${slug}.webp`))).size;
      const srcBytes = (await stat(from)).size;

      rows.push({
        category,
        slug,
        source: `${width}x${height}`,
        ratio: (width / height).toFixed(3),
        srcKB: Math.round(srcBytes / 1024),
        smKB: Math.round(smBytes / 1024),
        fullKB: Math.round(fullBytes / 1024),
      });
    } catch (error) {
      failures.push(`${dir}/${name} — ${error.message}`);
    }
  }
}

console.table(rows);
const saved = rows.reduce((sum, r) => sum + r.srcKB - r.fullKB - r.smKB, 0);
console.log(`\n${rows.length} artworks · ${rows.length * 2} files emitted · net ${saved} KB smaller than sources`);

if (failures.length) {
  console.log('\nNeeds attention:');
  for (const line of failures) console.log(`  • ${line}`);
}
