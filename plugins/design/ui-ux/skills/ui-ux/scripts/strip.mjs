import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [pageUrl, outputPrefix = 'shots/page'] = process.argv.slice(2);
const viewports = [[390, 844], [1440, 900]];
const bareStyle = `*,*::before,*::after{color:#111!important;background:#fff!important;background-image:none!important;
font-family:serif!important;box-shadow:none!important;text-shadow:none!important;border-color:#bbb!important;
filter:none!important;backdrop-filter:none!important;animation:none!important;transition:none!important}
img,video,svg,canvas{filter:grayscale(1) contrast(.4)!important}`;

if (!pageUrl) {
  console.error('Usage: node strip.mjs <url> [output-prefix]');
  process.exit(1);
}

mkdirSync(dirname(outputPrefix), { recursive: true });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

for (const [width, height] of viewports) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(pageUrl, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outputPrefix}-styled-${width}.png`, fullPage: true });
  await page.addStyleTag({ content: bareStyle });
  await page.screenshot({ path: `${outputPrefix}-bare-${width}.png`, fullPage: true });
  await page.close();
}

await browser.close();
