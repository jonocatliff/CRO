import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const slideshowDir = path.resolve(__dirname, '..', 'slideshow');
const outDir = path.join(slideshowDir, 'screenshots');

const slides = [
  'seo-three-buckets.html',
  'ai-seo.html',
  'two-tactics.html',
  'rendering-pizza.html',
  'rendering-technical.html',
  'keyword-research.html',
  'blog-clusters.html',
  'serp-analysis.html',
  'voice-reference.html',
  'service-vs-blog.html',
  'seo-black-box.html',
  'service-zipper.html',
  'onpage-seo-checklist.html',
  'technical-seo.html',
  'claude-skills.html',
  'off-page-seo.html',
  'next-steps.html',
];

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 2,
});
const page = await context.newPage();

const filter = process.argv[2];

for (let i = 0; i < slides.length; i++) {
  const file = slides[i];
  if (filter && !file.includes(filter)) continue;
  const url = 'file://' + path.join(slideshowDir, file);
  const num = String(i + 1).padStart(2, '0');
  const outFile = path.join(outDir, `${num}-${file.replace('.html', '.png')}`);
  // Slides where overflow → split into 2 slides instead of shrinking text.
  const splitSlides = new Set(['onpage-seo-checklist.html']);

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);

  if (splitSlides.has(file)) {
    // Render at NATIVE content height with no scaling — preserves text size.
    const contentHeight = await page.evaluate(
      () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
    );
    await page.setViewportSize({ width: 1920, height: contentHeight });
    await page.waitForTimeout(200);
    const tallFile = path.join(outDir, `${num}-${file.replace('.html', '-tall.png')}`);
    await page.screenshot({ path: tallFile, fullPage: false });
    console.log(`[${num}/${slides.length}] ${file} (tall ${1920}x${contentHeight}) -> ${path.basename(tallFile)}`);
    await page.setViewportSize({ width: 1920, height: 1080 });
    continue;
  }

  // Auto-shrink content if it overflows the 1080px viewport so nothing is cut off.
  await page.evaluate(() => {
    const body = document.body;
    const html = document.documentElement;
    const h = Math.max(body.scrollHeight, html.scrollHeight);
    const w = Math.max(body.scrollWidth, html.scrollWidth);
    const scaleH = 1080 / h;
    const scaleW = 1920 / w;
    const scale = Math.min(scaleH, scaleW, 1);
    if (scale < 1) {
      body.style.transformOrigin = 'top left';
      body.style.transform = `scale(${scale})`;
      body.style.width = `${100 / scale}%`;
      body.style.height = `${100 / scale}%`;
      html.style.overflow = 'hidden';
    }
  });
  await page.waitForTimeout(200);

  await page.screenshot({ path: outFile, fullPage: false });
  console.log(`[${num}/${slides.length}] ${file} -> ${path.basename(outFile)}`);
}

await browser.close();
console.log(`\nDone. ${slides.length} screenshots in ${outDir}`);
