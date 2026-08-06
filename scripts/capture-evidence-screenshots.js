/**
 * One-off UI screenshots for execution evidence (no login required).
 * Run: node scripts/capture-evidence-screenshots.js
 */
const { chromium } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "execution-reports", "screenshots");
const BASE = process.env.BASE_URL || "https://practicesoftwaretesting.com";

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.locator('[data-test="product-name"]').first().waitFor({ timeout: 30000 });
  await page.screenshot({ path: path.join(OUT, "01-home-catalog.png"), fullPage: false });

  await page.locator('[data-test="product-name"]').first().click();
  await page.locator('[data-test="product-name"], h1').first().waitFor({ timeout: 15000 });
  await page.screenshot({ path: path.join(OUT, "02-product-detail.png"), fullPage: false });

  await page.goto(`${BASE}/auth/login`, { waitUntil: "domcontentloaded" });
  await page.locator('[data-test="email"]').waitFor({ timeout: 15000 });
  await page.screenshot({ path: path.join(OUT, "03-login-page.png"), fullPage: false });

  await browser.close();
  console.log(`Screenshots saved to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
