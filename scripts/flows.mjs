import { chromium } from "playwright";
import { routes, missing } from "./preview.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: process.env.CHANNEL || "chrome",
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(3500);
  await page.route("**/*", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/missing")
      return route.fulfill({
        status: 404,
        contentType: "text/html;charset=utf-8",
        body: missing,
      });
    if (routes.has(path))
      return route.fulfill({
        contentType: "text/html;charset=utf-8",
        body: routes.get(path),
      });
    if (/^\/[\w/-]+\.\w+$/.test(path) && fs.existsSync("public" + path))
      return route.fulfill({ path: "public" + path });
    errors.push(path);
    return route.fulfill({ status: 404 });
  });
  const key = (k) => page.keyboard.press(k);
  const visible = async (selector) =>
    assert(await page.isVisible(selector), selector);
  await page.goto("http://localhost/pt");
  await page.waitForSelector("#intro[open]");
  await page.click("#intro button");
  await page.reload();
  await page.waitForTimeout(200);
  assert.equal(await page.isVisible("#intro"), false);
  await page.focus("header [data-open=menu]");
  await key("Enter");
  await visible("#menu");
  await key("Escape");
  assert.equal(
    await page.evaluate(() => document.activeElement.dataset.open),
    "menu",
  );
  await key("Control+k");
  await visible("#palette");
  await page.fill("#palette input", "Carreira");
  await key("Enter");
  await page.waitForTimeout(250);
  assert(page.url().endsWith("#experience"));
  assert.equal(
    await page.getAttribute("#lang", "href"),
    "http://localhost/en#experience",
  );
  await key("Control+k");
  await page.click("#palette button[data-open]");
  await page.fill("#terminal input", "projects");
  await key("Enter");
  assert((await page.innerText("pre")).includes("desconhecido"));
  await key("Escape");
  assert.equal(await page.locator("#skills select, #skills .strip").count(), 0);
  assert.equal(await page.locator("#education article").count(), 2);
  await page.selectOption("#certifications select:first-of-type", "Engenharia de Software");
  await visible(".software-area");
  await page.selectOption("#certifications select:first-of-type", "");
  assert.equal(await page.innerText("#certifications h2"), "Certificados");
  assert.deepEqual(await page.locator("#certifications select").evaluateAll(
    (items) => items.map((item) => item.getAttribute("aria-label")),
  ), ["Área", "Ano", "Tipo"]);
  await page.selectOption('#certifications [aria-label="Ano"]', "2026");
  assert.equal(await page.locator(".cards article:visible").count(), 2);
  await page.selectOption('#certifications [aria-label="Ano"]', "");
  await page.fill("#certifications input", "Huawei");
  assert.equal(await page.locator(".cards article:visible").count(), 1);
  await page.fill("#certifications input", "");
  await page.click("#view");
  await visible(".carousel");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("http://localhost/en#contact");
  await page.waitForSelector(".still");
  await visible("#copy");
  assert.equal(await page.innerText("#certifications h2"), "Certificates");
  await page.click("#copy");
  await page.waitForFunction(
    () => document.querySelector("#contact output").textContent.length > 0,
  );
  await page.screenshot({ path: "reports/contact.png" });
  await page.evaluate(() => scrollTo(0, 0));
  await page.click("header [data-open=menu]");
  await page.click('#menu a[href="#skills"]');
  await page.waitForTimeout(200);
  assert(page.url().endsWith("#skills"));
  const response = await page.goto("http://localhost/missing");
  assert.equal(response.status(), 404);
  await visible('a[href="/pt"]');
  await visible('a[href="/en"]');
  await page.addInitScript(() => {
    sessionStorage.removeItem("intro");
    CanvasRenderingContext2D.prototype.getImageData = () => {
      throw new DOMException("Canvas blocked", "SecurityError");
    };
  });
  await page.goto("http://localhost/pt");
  await page.evaluate(() => document.querySelector("header img").decode());
  assert.equal(await page.isVisible("#intro"), false);
  await page.click("header [data-open=menu]");
  await visible("#menu");
  await key("Escape");
  assert.deepEqual(errors, []);
  console.log(
    "OK · intro, menu, Esc, focus, Ctrl K, terminal, filters, language hash, mobile, contact",
  );
} finally {
  await browser.close();
}
