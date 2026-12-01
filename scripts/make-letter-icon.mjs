import sharp from 'sharp';

const [letter, output] = process.argv.slice(2);
if (process.argv.length !== 4 || !/^[A-Z]$/.test(letter) || !output.endsWith('.png')) {
  console.error('Usage: node scripts/make-letter-icon.mjs <A-Z> <out.png>');
  process.exit(1);
}

const size = 1024;
const background = '#111113';
const glyph = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">
    <rect width="1024" height="1024" fill="${background}"/>
    <text x="512" y="780" text-anchor="middle" font-family="sans-serif"
      font-size="800" font-weight="600" fill="#ECECEE">${letter}</text>
  </svg>`);
const ink = await sharp(glyph)
  .trim({ background })
  .resize({ height: Math.round(size * 0.55) })
  .png()
  .toBuffer();

await sharp({ create: { width: size, height: size, channels: 3, background } })
  .composite([{ input: ink, gravity: 'centre' }])
  .png()
  .toFile(output);
