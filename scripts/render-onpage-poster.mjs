import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const slideshowDir = path.resolve(__dirname, '..', 'slideshow');
const url = 'file://' + path.join(slideshowDir, 'onpage-seo-checklist.html');
const outFile = path.join(slideshowDir, 'onpage-seo-checklist-poster.png');

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 2400, height: 1350 },
  deviceScaleFactor: 2,
});
const page = await context.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

const contentHeight = await page.evaluate(
  () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
);
await page.setViewportSize({ width: 2400, height: contentHeight });
await page.waitForTimeout(300);
await page.screenshot({ path: outFile, fullPage: false });

await browser.close();
console.log(`Saved: ${outFile} (${2400}x${contentHeight} @ 2x)`);
