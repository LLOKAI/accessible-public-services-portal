const { mkdir } = require('node:fs/promises');
const { dirname, resolve } = require('node:path');
const { chromium } = require('@playwright/test');

async function exportWorkshopGuide() {
  const [originalImage, baselinePdf] = process.argv.slice(2);
  if (Boolean(originalImage) !== Boolean(baselinePdf)) {
    throw new Error('For a baseline export, supply both the original JPEG and a PDF output path.');
  }
  const output = resolve(baselinePdf || 'docs/assets/documents/digital-skills-workshop-checklist.pdf');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ javaScriptEnabled: false });
    if (originalImage) {
      await page.route('**/workshop-1280.jpg', route =>
        route.fulfill({ path: resolve(originalImage), contentType: 'image/jpeg' }));
    }
    const response = await page.goto('http://127.0.0.1:4173/workshop-guide.html');
    if (!response?.ok()) {
      throw new Error('Start the local preview before exporting the workshop guide.');
    }
    await page.locator('.portal-guide-figure img').evaluate(image => image.decode());
    await page.evaluate(async () => { await document.fonts.ready; });
    await mkdir(dirname(output), { recursive: true });
    await page.pdf({
      path: output,
      tagged: true,
      outline: true,
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log(output);
  } finally {
    await browser.close();
  }
}

exportWorkshopGuide().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
