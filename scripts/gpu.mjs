import "./offline.mjs";
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.CHANNEL || "chrome",
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(pathToFileURL("reports/pt.html").href + "#skills");
  await page.waitForSelector(".space canvas", { timeout: 5000 });
  assert(!(await page.isVisible("#intro")));
  await page.screenshot({ path: "reports/gpu.png" });
  await page.evaluate(() =>
    document
      .querySelector(".space canvas")
      .getContext("webgl2")
      .getExtension("WEBGL_lose_context")
      .loseContext(),
  );
  await page.waitForSelector(".space", { state: "detached", timeout: 3000 });
  assert(await page.isVisible(".cta"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(pathToFileURL("reports/en.html").href);
  assert.equal(await page.locator(".space").count(), 0);
  assert.deepEqual(errors, []);
  console.log("OK · GLSL, WebGL loss, deep link, reduced motion");
} finally {
  await browser.close();
}
