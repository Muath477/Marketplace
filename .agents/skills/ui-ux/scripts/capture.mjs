import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const baseUrl = process.env.BASE_URL;
const pagePaths = process.argv.slice(2);
const viewports = [[390, 844], [768, 1024], [1440, 900]];
const colorSchemes = ['light', 'dark'];

if (!baseUrl || pagePaths.length === 0) {
  console.error('Usage: BASE_URL=https://example.com node capture.mjs /ar /en');
  process.exit(1);
}

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

for (const colorScheme of colorSchemes) {
  for (const [width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme });
    const page = await context.newPage();
    for (const pagePath of pagePaths) {
      await page.goto(new URL(pagePath, baseUrl).href, { waitUntil: 'networkidle' });
      const screenshotName = `${colorScheme}-${width}${pagePath.replaceAll('/', '_')}.png`;
      await page.screenshot({ path: `shots/${screenshotName}`, fullPage: true });
      await page.waitForTimeout(1000);
    }
    await context.close();
  }
}

await browser.close();
