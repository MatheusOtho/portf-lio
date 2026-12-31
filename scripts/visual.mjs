import { chromium } from "playwright";
import fs from "node:fs";
import { routes } from "./preview.mjs";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: process.env.CHANNEL || "chrome" });
fs.mkdirSync("reports", { recursive: true });
const p = await b.newPage({ reducedMotion: "reduce" });
p.on("pageerror", (e) => console.error(e.message));
p.on("console", (m) => {
  if (m.type() === "error") console.error(m.text());
});
await p.route("**/*", (r) => {
  const path = new URL(r.request().url()).pathname;
  if (routes.has(path))
    return r.fulfill({
      contentType: "text/html;charset=utf-8",
      body: routes.get(path),
    });
  if (/^\/[\w/-]+\.\w+$/.test(path) && fs.existsSync("public" + path))
    return r.fulfill({ path: "public" + path });
  return r.fulfill({ status: 404 });
});
for (const lang of ["pt", "en"])
  for (const [width, height] of [
    [1440, 900],
    [360, 800],
    [768, 1024],
    [320, 700],
    [720, 450],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("http://localhost/" + lang);
    const name = "reports/" + lang + width;
    assert.equal(
      await p.evaluate(() => document.body.scrollWidth),
      width,
      name,
    );
    console.log(name, width);
    await p.screenshot({ path: name + ".png" });
    if (width === 1440 || width === 360)
      await p.screenshot({ path: name + "-all.png", fullPage: true });
  }
await b.close();
