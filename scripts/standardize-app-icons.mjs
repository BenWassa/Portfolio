// Non-destructive by default. Standardize existing app-card PNG corners only.
// Usage: node scripts/standardize-app-icons.mjs [--write|--check] [file.png ...]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import sharp from 'sharp';

const directory = fileURLToPath(new URL('../src/public/assets/projects/', import.meta.url));
const defaultFiles = ['STARK.png', 'Vox.png', 'wrestle.png', 'narrative.png', 'haus.png'];
const size = 1024;
const radius = size * 0.225; // 230.4 px, circular corner.
// At the top raster row (y=0.5), antialiasing makes the first opaque x
// smaller than the geometric radius: x = r - sqrt(r - 0.25).
const topEdgeTarget = radius - Math.sqrt(radius - 0.25);
const estimatedRadius = (edge) => edge + Math.sqrt(edge) + 0.5;
const args = new Set(process.argv.slice(2));
const files = [...args].filter((arg) => !arg.startsWith('--'));
if (
  files.some((file) => !/^[\w-]+\.png$/.test(file)) ||
  [...args].some((arg) => arg.startsWith('--') && arg !== '--write' && arg !== '--check') ||
  (args.has('--write') && args.has('--check'))
) {
  throw new Error('Usage: node scripts/standardize-app-icons.mjs [--write|--check] [file.png ...]');
}

const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="white"/></svg>`
);
const threshold = 128;
async function topEdgeRadius(buffer) {
  const { data, info } = await sharp(buffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.width !== size || info.height !== size || info.channels !== 4)
    throw new Error('Expected 1024x1024 RGBA');
  const middle = Math.floor(size / 2);
  const centerAlpha = data[(middle * size + middle) * 4 + 3];
  const topCenterAlpha = data[middle * 4 + 3];
  if (centerAlpha < 250 || topCenterAlpha < 250)
    throw new Error('Unexpected transparency through icon centre');
  for (let x = 0; x < middle; x++) {
    if (data[x * 4 + 3] >= threshold) return x;
  }
  throw new Error('Cannot detect solid top edge');
}

// The baked backings are dark, but the tile rims produce a sharp RGB change.
const rimThreshold = new Map([
  ['STARK.png', 8],
  ['hearth.png', 30],
]);
async function cropToSquare(buffer, minContrast, cornerInset) {
  const {
    data,
    info: { width, height },
  } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const margin = (vertical, reverse) => {
    const depth = vertical ? height : width;
    const span = vertical ? width : height;
    const start = Math.floor((span * 3) / 8);
    const end = Math.floor((span * 5) / 8);
    const offset = (inset, across) => {
      const along = reverse ? depth - 1 - inset : inset;
      return (vertical ? along * width + across : across * width + along) * 4;
    };
    let best = minContrast;
    let edge;
    // Sample the middle quarter of each edge to avoid the baked rounded corners.
    for (let inset = 0; inset < depth / 5; inset++) {
      let score = 0;
      for (let across = start; across < end; across++) {
        const outer = offset(inset, across);
        if (minContrast === undefined) {
          score += Number(data[outer + 3] >= threshold);
        } else {
          const inner = offset(inset + 2, across);
          score += Math.max(
            Math.abs(data[inner] - data[outer]),
            Math.abs(data[inner + 1] - data[outer + 1]),
            Math.abs(data[inner + 2] - data[outer + 2])
          );
        }
      }
      if (minContrast === undefined && score >= (end - start) / 2) return inset;
      if (score / (end - start) > best) {
        best = score / (end - start);
        edge = inset + 2;
      }
    }
    if (edge === undefined) throw new Error('Cannot detect icon body edge');
    return edge;
  };
  const left = margin(false, false);
  const top = margin(true, false);
  const bodyWidth = width - left - margin(false, true);
  const bodyHeight = height - top - margin(true, true);
  const bodySide = Math.min(bodyWidth, bodyHeight);
  // Trim LayerUp just inside its baked corners so the new mask defines the edge.
  const side = bodySide < size ? bodySide - 2 * cornerInset : bodySide;
  return {
    left: left + Math.floor((bodyWidth - side) / 2),
    top: top + Math.floor((bodyHeight - side) / 2),
    width: side,
    height: side,
  };
}

let failed = false;
for (const file of files.length ? files : defaultFiles) {
  const path = join(directory, file);
  const original = await readFile(path);
  const meta = await sharp(original).metadata();
  const isFullSize = meta.width === size && meta.height === size;
  if (args.has('--check')) {
    if (!isFullSize) {
      console.log(`FAIL ${file}: expected 1024x1024, got ${meta.width}x${meta.height}`);
      failed = true;
      continue;
    }
    const before = await topEdgeRadius(original);
    const ok = Math.abs(before - topEdgeTarget) <= 8;
    console.log(
      `${ok ? 'OK' : 'FAIL'} ${file}: ${((100 * estimatedRadius(before)) / size).toFixed(2)}% radius`
    );
    if (!ok) failed = true;
    continue;
  }
  const contrast = rimThreshold.get(file);
  // The backed inputs have fully opaque corners. Once masked, skip rim detection.
  const backed =
    contrast !== undefined &&
    (!meta.hasAlpha ||
      (
        await sharp(original)
          .extract({ left: 0, top: 0, width: 1, height: 1 })
          .ensureAlpha()
          .raw()
          .toBuffer()
      )[3] === 255);
  const crop =
    backed || file === 'layer-up.png' || meta.width !== meta.height
      ? await cropToSquare(original, backed ? contrast : undefined, file === 'layer-up.png' ? 8 : 0)
      : undefined;
  const needsResize = !isFullSize || (crop && crop.width !== size);
  const prepared = needsResize
    ? await (crop ? sharp(original).extract(crop) : sharp(original))
        .resize(size, size, { kernel: sharp.kernel.lanczos3 })
        .png()
        .toBuffer()
    : original;
  const before = await topEdgeRadius(prepared);
  if (!needsResize && Math.abs(before - topEdgeTarget) <= 2) {
    console.log(`unchanged ${file}: already at target`);
    continue;
  }
  if (before > radius + 8) {
    throw new Error(
      `${file}: existing ${before}px radius is larger than target; manual restoration required`
    );
  }
  const output = await sharp(prepared)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  const after = await topEdgeRadius(output);
  if (Math.abs(after - topEdgeTarget) > 8)
    throw new Error(`${file}: output radius ${after}px failed verification`);
  if (args.has('--write')) await writeFile(path, output);
  console.log(
    `${args.has('--write') ? 'wrote' : 'dry-run'} ${file}: ${((100 * estimatedRadius(before)) / size).toFixed(2)}% -> ${((100 * estimatedRadius(after)) / size).toFixed(2)}%`
  );
}
if (failed) process.exitCode = 1;
if (!args.has('--write') && !args.has('--check')) {
  console.log('Dry run only. Use --write to update PNGs; --check to verify.');
}
