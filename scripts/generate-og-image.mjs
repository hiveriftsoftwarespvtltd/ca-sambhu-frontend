import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const logo = await sharp(path.join(rootDir, 'src/assets/images/brand/logo.jpeg'))
  .resize(240, 240, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .png()
  .toBuffer();

const svg = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071A3E" />
      <stop offset="100%" stop-color="#0E2A5E" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="616" width="1200" height="14" fill="#F4761C" />
  <rect x="84" y="175" width="280" height="280" rx="24" fill="#FFFFFF" />
  <text x="415" y="255" fill="#F4761C" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="3">CHARTERED ACCOUNTANTS</text>
  <text x="415" y="330" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-size="56" font-weight="800">Shambhu Kumar &amp; Co.</text>
  <text x="415" y="392" fill="#CDD9F0" font-family="Arial, Helvetica, sans-serif" font-size="26">Audit  ·  Taxation  ·  Financial Advisory  ·  Virtual CFO</text>
  <text x="415" y="452" fill="#FF944D" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="600">shambhukumar.co.in</text>
</svg>
`);

await sharp(svg)
  .composite([{ input: logo, left: 104, top: 195 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(rootDir, 'public/og-image.png'));

console.log('Generated public/og-image.png (1200x630)');
