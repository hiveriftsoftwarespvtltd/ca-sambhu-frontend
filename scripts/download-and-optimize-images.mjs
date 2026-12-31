import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const imagesRoot = path.join(rootDir, 'src', 'assets', 'images');

// Curated Unsplash photos (direct images.unsplash.com CDN, high-res source)
const ASSETS = [
  // Hero (1920x1080)
  { out: 'hero/financial-advisory.webp', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85', w: 1920, h: 1080, q: 78 },
  { out: 'hero/corporate-consultation.webp', url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85', w: 1920, h: 1080, q: 78 },
  { out: 'hero/business-growth.webp', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85', w: 1920, h: 1080, q: 78 },

  // Home sections (1000x800 split / 1600x600 CTA)
  { out: 'home/about-firm.webp', url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 800, q: 80 },
  { out: 'home/why-choose-us.webp', url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 800, q: 80 },
  { out: 'home/advisory-process.webp', url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 800, q: 80 },
  { out: 'home/financial-tools.webp', url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 800, q: 80 },
  { out: 'home/consultation.webp', url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 600, q: 76 },
  { out: 'home/faq-support.webp', url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=85', w: 900, h: 720, q: 80 },

  // Six Core Services (800x450 card + banner 1600x900)
  { out: 'services/audit-assurance/banner.webp', url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/audit-assurance/card.webp', url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/audit-assurance/overview.webp', url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  { out: 'services/taxation-advisory/banner.webp', url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/taxation-advisory/card.webp', url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/taxation-advisory/overview.webp', url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  { out: 'services/financial-advisory/banner.webp', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/financial-advisory/card.webp', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/financial-advisory/overview.webp', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  { out: 'services/virtual-cfo/banner.webp', url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/virtual-cfo/card.webp', url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/virtual-cfo/overview.webp', url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  { out: 'services/msme-funding/banner.webp', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/msme-funding/card.webp', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/msme-funding/overview.webp', url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  { out: 'services/startup-advisory/banner.webp', url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'services/startup-advisory/card.webp', url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85', w: 800, h: 450, q: 78 },
  { out: 'services/startup-advisory/overview.webp', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 750, q: 78 },

  // Industries (640x480)
  { out: 'industries/manufacturing.webp', url: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/information-technology.webp', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/ecommerce.webp', url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/healthcare.webp', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/education.webp', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/real-estate.webp', url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/logistics.webp', url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/hospitality.webp', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/startups.webp', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/msmes.webp', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/ngos-trusts.webp', url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },
  { out: 'industries/financial-services.webp', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80', w: 640, h: 480, q: 76 },

  // About / Articles / Contact / Calculator / Fallback
  { out: 'about/office-hero.webp', url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 900, q: 78 },
  { out: 'articles/editorial-hero.webp', url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 720, q: 78 },
  { out: 'contact/consultation-hero.webp', url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 720, q: 78 },
  { out: 'calculator/gst-hero.webp', url: 'https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&w=1600&q=85', w: 1600, h: 720, q: 78 },
  { out: 'fallback/article-default.webp', url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80', w: 800, h: 450, q: 76 },
  { out: 'about/auth-panel.webp', url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', w: 1000, h: 1200, q: 78 },
];

async function processAsset(asset) {
  const outPath = path.join(imagesRoot, asset.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const res = await fetch(asset.url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${asset.url}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) {
    throw new Error(`Unexpected content-type ${contentType} for ${asset.url}`);
  }

  const inputBuf = Buffer.from(await res.arrayBuffer());
  const outputBuf = await sharp(inputBuf)
    .resize(asset.w, asset.h, { fit: 'cover', position: 'attention' })
    .webp({ quality: asset.q })
    .toBuffer();

  fs.writeFileSync(outPath, outputBuf);
  return {
    out: asset.out,
    origKB: (inputBuf.length / 1024).toFixed(1),
    optKB: (outputBuf.length / 1024).toFixed(1),
    dims: `${asset.w}x${asset.h}`,
    url: asset.url,
  };
}

const results = [];
const failures = [];

for (const asset of ASSETS) {
  try {
    const info = await processAsset(asset);
    results.push(info);
    console.log(`OK ${info.out} (${info.dims}) ${info.origKB}KB -> ${info.optKB}KB`);
  } catch (err) {
    failures.push({ out: asset.out, error: err.message });
    console.error(`FAIL ${asset.out}: ${err.message}`);
  }
}

fs.writeFileSync(
  path.join(rootDir, 'scripts', 'image-manifest.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), results, failures }, null, 2),
);

console.log(`\nDONE: ${results.length} succeeded, ${failures.length} failed.`);
if (failures.length > 0) process.exitCode = 1;
