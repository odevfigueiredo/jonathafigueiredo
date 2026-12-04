import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
const base = new URL(process.env.PORTFOLIO_URL || "http://127.0.0.1:8000/").href;
try {
  await mkdir("qa", { recursive: true });
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await page.goto(base);
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(await page.locator("#project-grid article:visible").count(), 7);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "horizontal overflow at " + width);
    if (width <= 760) {
      await page.locator(".menu-toggle").click();
      assert.equal(await page.locator(".menu-toggle").getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await page.locator(".menu-toggle").getAttribute("aria-expanded"), "false");
      assert.ok(await page.locator(".menu-toggle").evaluate(e => e === document.activeElement));
    }
    await page.locator('[data-filter="finance"]').click();
    assert.equal(await page.locator("#project-grid article:visible").count(), 2);
    assert.equal(await page.locator('[data-filter="finance"]').getAttribute("aria-pressed"), "true");
    await page.locator('[data-filter="all"]').click();
    assert.equal(await page.locator("#project-grid article:visible").count(), 7);
    await page.locator("#form-contato button[type=submit]").click();
    assert.equal(await page.locator("#nome").getAttribute("aria-invalid"), "true");
    assert.ok(await page.locator("#nome").evaluate(e => e === document.activeElement));
    assert.equal(errors.length, 0, errors.join("; "));
    await page.screenshot({ path: "qa/portfolio-" + width + ".png", fullPage: true });
    await page.close();
  }
  const offline = await browser.newContext({ javaScriptEnabled: false });
  await offline.route("**/*", route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  const page = await offline.newPage();
  await page.goto(base);
  assert.equal(await page.locator("#project-grid article:visible").count(), 7);
  assert.ok(await page.locator('.contact-links a[href^="mailto:"]').isVisible());
  await offline.close();
} finally { await browser.close(); }
console.log("Portfolio browser smoke checks passed");
