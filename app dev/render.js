const path = require('path');
const { execSync } = require('child_process');

async function main() {
  let playwright;
  try {
    playwright = require('playwright');
  } catch {
    // Fallback to global npx cache or chrome headless if needed
    const globalRoot = execSync('npm root -g').toString().trim();
    playwright = require(path.join(globalRoot, 'playwright'));
  }

  const browser = await playwright.chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1400, height: 1000 },
    deviceScaleFactor: 3,
  });

  const page = await context.newPage();
  const htmlPath = 'file:///C:/Users/Babal/.gemini/antigravity/brain/8ea5d41b-2df8-40ee-a0f2-0e6d9cbd7a1b/scratch/screens.html';
  await page.goto(htmlPath, { waitUntil: 'networkidle' });

  const outDir = 'C:\\Users\\Babal\\.gemini\\antigravity\\brain\\8ea5d41b-2df8-40ee-a0f2-0e6d9cbd7a1b';
  await page.locator('#screen-1').screenshot({ path: path.join(outDir, '01-classes-home.png') });
  await page.locator('#screen-2').screenshot({ path: path.join(outDir, '02-tuffy-start.png') });
  await page.locator('#screen-3').screenshot({ path: path.join(outDir, '03-tuffy-active.png') });

  await browser.close();
  console.log('Rendered 3 PNG screenshots successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
