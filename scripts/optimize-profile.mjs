/**
 * Profile portrait pipeline — source headshot → square WebP in /public/profile.
 *
 * The source is a 1086×1448 portrait. The avatar frame is square, so the crop
 * is taken here rather than left to `object-fit`: that way the shipped file is
 * all subject and no wasted pixels, and the framing is identical at every
 * breakpoint instead of shifting with the container.
 *
 * The crop keeps the full head with headroom and cuts at the chest — a
 * standard portrait framing. TOP_OFFSET is measured from the source top edge.
 *
 * Sharp is only needed to (re)generate the file, never to build or deploy:
 *
 *   npm install --no-save sharp
 *   node scripts/optimize-profile.mjs
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = join(root, 'Profile Picture');
const OUT_DIR = join(root, 'public', 'profile');
const OUT_NAME = 'sanjida-akter.webp';

/** Rendered at up to 168px; 560 covers a 3× display without being wasteful. */
const SIZE = 560;
/** Pixels trimmed from the top so the crop sits just above the hairline. */
const TOP_OFFSET = 40;

const candidates = (await readdir(SRC_DIR)).filter((name) => /\.(jpe?g|png|webp|tiff?)$/i.test(name));
if (candidates.length === 0) throw new Error(`No image found in "${SRC_DIR}"`);
if (candidates.length > 1) {
  console.log(`Note: ${candidates.length} images present, using the largest.`);
}

// Pick the highest-resolution candidate rather than relying on filename order.
const ranked = await Promise.all(
  candidates.map(async (name) => {
    const { width = 0, height = 0 } = await sharp(join(SRC_DIR, name)).metadata();
    return { name, pixels: width * height, width, height };
  }),
);
ranked.sort((a, b) => b.pixels - a.pixels);
const chosen = ranked[0];

const side = Math.min(chosen.width, chosen.height);
// Clamp so an unexpected source aspect ratio can never crop outside the image.
const top = Math.max(0, Math.min(TOP_OFFSET, chosen.height - side));
const left = Math.round((chosen.width - side) / 2);

await mkdir(OUT_DIR, { recursive: true });
await sharp(join(SRC_DIR, chosen.name))
  .rotate() // honour EXIF orientation before cropping
  .extract({ left, top, width: side, height: side })
  .resize(SIZE, SIZE, { fit: 'cover' })
  .webp({ quality: 82, effort: 6, smartSubsample: true })
  .toFile(join(OUT_DIR, OUT_NAME));

const srcBytes = (await stat(join(SRC_DIR, chosen.name))).size;
const outBytes = (await stat(join(OUT_DIR, OUT_NAME))).size;

console.log(`source : ${chosen.name} (${chosen.width}×${chosen.height}, ${Math.round(srcBytes / 1024)} KB)`);
console.log(`crop   : ${side}×${side} at (${left}, ${top})`);
console.log(`output : public/profile/${OUT_NAME} (${SIZE}×${SIZE}, ${Math.round(outBytes / 1024)} KB)`);
